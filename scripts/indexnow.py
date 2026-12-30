"""Read-only IndexNow planner. No notification transport, even in production."""
import argparse
import concurrent.futures
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import time
from urllib import error, request, robotparser
import xml.etree.ElementTree as ET

HOST = 'cc.bruniaux.com'
KEY = 'cd76d8c880a7d5e9a2113145db82aa3a'  # Public proof file, not a credential.
BASE = 'https://' + HOST
SCHEMA = 1


def path_for(url, xml=False):
    if not url.startswith(BASE + '/'):
        return None
    path = url[len(BASE):]
    if xml:
        return path if re.fullmatch(r'/sitemap[-\w]*\.xml', path) else None
    if not re.fullmatch(r'/(?:[\w-]+/)*', path, re.ASCII):
        return None
    if re.match(r'^/(?:fr/)?(?:drafts?|api|_astro|admin|private|preview|search|404)(/|$)', path):
        return None
    return path


class Page(HTMLParser):
    """Fingerprint editorial text and destinations, ignoring assets and executable code."""
    def __init__(self):
        super().__init__()
        self.canonicals, self.robots, self.meta = [], [], []
        self.main, self.body = [], []
        self.area = self.skip = self.title = 0
        self.metric = []
        self.updated = False

    def handle_starttag(self, tag, attrs):
        d = {k: v or '' for k, v in attrs}
        if tag in ('script', 'style', 'svg', 'template', 'noscript'):
            self.skip += 1
        if self.skip:
            return
        # Rebuilding a site refreshes GitHub counters independently of content.
        classes = set(d.get('class', '').split())
        if ('data-sponsor-metric' in d or 'data-sponsor-project' in d
                or classes & {'guide-stars', 'sponsor-snapshot'}
                or (tag == 'p' and {'mt-2', 'text-xs', 'text-text-muted', 'leading-relaxed'} <= classes)):
            self.metric.append(tag)
        if tag == 'p' and 'last-updated' in classes:
            self.updated = True
        if tag == 'main':
            self.area += 1
        if tag == 'title':
            self.title = 1
        if tag == 'link' and 'canonical' in d.get('rel', '').lower().split():
            self.canonicals.append(d.get('href'))
        if tag == 'meta':
            name = d.get('name', '').lower()
            if name in ('robots', 'bingbot', 'yandex', 'yandexbot'):
                self.robots.append(d.get('content', ''))
            if name == 'description':
                self.meta.append(d.get('content', ''))
        if tag in ('a', 'img'):
            self.handle_data(d.get('href' if tag == 'a' else 'alt', ''))

    def handle_endtag(self, tag):
        if tag == 'p':
            self.updated = False
        if tag in ('script', 'style', 'svg', 'template', 'noscript'):
            self.skip = max(self.skip - 1, 0)
        elif self.metric and tag == self.metric[-1]:
            self.metric.pop()
        elif not self.skip and tag == 'main':
            self.area = max(self.area - 1, 0)
        elif not self.skip and tag == 'title':
            self.title = 0

    def handle_data(self, data):
        # Shared guide timestamps can advance for an edit to a different chapter.
        if self.updated and re.fullmatch(r'[A-Z][a-z]{2} \d{1,2}, \d{4}', data.strip()):
            return
        if self.metric and (re.fullmatch(r'[\d\s.,\u202f]+[kKmM]?(?:\s*(?:stars|étoiles|GitHub stars|étoiles sur GitHub)(?:\s*↗)?)?', data.strip())
                            or data.strip().startswith(('Updated ', 'Mis à jour le ', 'Cached GitHub snapshot', 'Données GitHub en cache'))):
            return
        if not self.skip:
            (self.meta if self.title else self.main if self.area else self.body).append(data)

    def evaluate(self, url, robots=''):
        if self.canonicals != [url]:
            return 'canonical', None
        if re.search(r'\b(noindex|none)\b', ' '.join([robots, *self.robots]), re.I):
            return 'noindex', None
        text = ' '.join(' '.join(self.main or self.body).split())
        if not text:
            return 'empty', None
        # Keep the original ledger's 210-term footer in the fingerprint only.
        # Adding a term changes this navigation counter on every definition.
        if re.fullmatch(re.escape(BASE) + r'/glossary/[\w-]+/', url):
            text = re.sub(r' /glossary/ See all \d+ terms$', ' /glossary/ See all 210 terms', text)
        raw = json.dumps([self.meta, text], ensure_ascii=False).encode()
        return 'valid', hashlib.sha256(raw).hexdigest()


class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def live(path):
    # Only the configured domain, only GET, and never follow a redirect.
    if not (path_for(BASE + path) or path_for(BASE + path, True)
            or path in ('/robots.txt', '/indexnow-release.txt', '/' + KEY + '.txt')):
        raise ValueError('Unsafe path')
    for attempt in range(3):
        try:
            time.sleep(.25)
            req = request.Request(BASE + path, headers={'User-Agent': 'Bruniaux-IndexNow-DryRun/1.0'}, method='GET')
            with request.build_opener(NoRedirect).open(req, timeout=20) as res:
                data = res.read(10_000_001)
                if len(data) > 10_000_000:
                    raise ValueError('Response too large')
                return res.status, data.decode('utf-8'), ','.join(res.headers.get_all('X-Robots-Tag', []))
        except error.HTTPError as exc:
            if (exc.code < 500 and exc.code != 429) or attempt == 2:
                return exc.code, '', ''
        except (error.URLError, TimeoutError):
            if attempt == 2:
                raise
        time.sleep(2 ** (attempt + 1))


def directory(root):
    root = root.resolve()
    obs = root / 'observations.json'
    headers = json.loads(obs.read_text()) if obs.is_file() else {}

    def fetch(path):
        dest = root / path[1:]
        if path.endswith('/'):
            dest = dest / 'index.html'
        if not dest.resolve().is_relative_to(root):
            raise ValueError('Invalid file path')
        info = headers.get(path, {})
        code = info.get('status', 200 if dest.is_file() else 404)
        return code, dest.read_text(encoding='utf-8') if code == 200 else '', info.get('robots', '')
    return fetch


def required(get, path):
    code, body, _ = get(path)
    if code != 200:
        raise ValueError(f'{path} HTTP {code}')
    return body


def inventory(get):
    def locs(doc):
        return [v.text.strip() for v in doc.findall('./*/{*}loc')]
    top = ET.fromstring(required(get, '/sitemap-index.xml'))
    if top.tag.split('}')[-1] != 'sitemapindex':
        raise ValueError('Expected sitemap index')
    urls = []
    for location in locs(top):
        path = path_for(location, True)
        if not path:
            raise ValueError('Unexpected sitemap location')
        doc = ET.fromstring(required(get, path))
        if doc.tag.split('}')[-1] != 'urlset':
            raise ValueError('Invalid sitemap')
        urls.extend(locs(doc))
    if BASE + '/' not in urls or len(urls) > 10000:
        raise ValueError('Unexpected sitemap size or missing homepage')
    return urls


def inspect_site(get, release, previous=None):
    if previous is not None and (previous['host'] != HOST or previous['schema'] != SCHEMA
                                 or not previous.get('fingerprints')):
        raise ValueError('Invalid baseline')
    def check_release():
        if required(get, '/indexnow-release.txt').strip() != release:
            raise ValueError('Production release does not match expected build')
        if required(get, '/' + KEY + '.txt').rstrip('\r\n') != KEY:
            raise ValueError('Incorrect public key')
    check_release()
    rules = robotparser.RobotFileParser()
    rules.parse(required(get, '/robots.txt').splitlines())
    urls = inventory(get)
    def inspect(url):
        path = path_for(url)
        if not path:
            return 'unsafe', None
        if any(not rules.can_fetch(bot, url) for bot in ('*', 'Bingbot', 'YandexBot')):
            return 'robots', None
        try:
            code, body, header = get(path)
            if code != 200:
                return ('redirect' if code in (301, 302, 303, 307, 308) else f'HTTP {code}'), None
            page = Page()
            page.feed(body)
            page.close()
            return page.evaluate(url, header)
        except (OSError, ValueError, TimeoutError) as exc:
            return type(exc).__name__, None

    distinct = sorted(set(urls))
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        results = dict(zip(distinct, pool.map(inspect, distinct)))
    check_release()
    hashes = {url: digest for url, (_, digest) in results.items() if digest}
    excluded = {url: reason for url, (reason, digest) in results.items() if not digest}
    errors = {url: reason for url, reason in excluded.items()
              if reason not in ('unsafe', 'robots', 'noindex', 'redirect', 'canonical')}
    if BASE + '/' not in hashes:
        raise ValueError('Homepage ineligible')
    prior = previous['fingerprints'] if previous else hashes
    selected = sorted(url for url, digest in hashes.items() if prior.get(url) != digest)
    pending = previous.get('reviewRemoved', []) if previous else []
    if not isinstance(pending, list) or any(not isinstance(u, str) or not path_for(u) for u in pending):
        raise ValueError('Invalid pending removals')
    removed = sorted((set(pending) | set(prior)) - set(hashes))
    # Removed URLs require separate 404/410 confirmation. Never infer deletion from a sitemap.
    report = dict(host=HOST, mode='dry-run', release=release, publicKeyMatch=True,
                  detected=len(urls), duplicates=len(urls)-len(distinct), eligible=len(hashes),
                  baseline=previous is None, unchanged=len(hashes)-len(selected),
                  candidates=selected, excluded=excluded, reviewRemoved=removed, errors=errors,
                  posts=0)
    return report, dict(schema=SCHEMA, host=HOST, release=release, fingerprints=hashes, reviewRemoved=removed)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, help='Local dist directory instead of HTTPS')
    parser.add_argument('--release', required=True)
    parser.add_argument('--previous', type=Path)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    if not re.fullmatch(r'[a-f0-9]{40}(?::[0-9]+:[0-9]+)?', args.release):
        parser.error('Expected full production revision, with run and attempt for Pages')
    previous = json.loads(args.previous.read_text()) if args.previous else None
    report, state = inspect_site(directory(args.root) if args.root else live, args.release, previous)
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / 'report.json').write_text(json.dumps(report, indent=2) + '\n')
    print(f"{HOST} dry-run {args.release}: {report['detected']} detected, "
          f"{report['eligible']} eligible, {len(report['candidates'])} candidates, "
          f"{len(report['excluded'])} excluded, {len(report['errors'])} errors, 0 POST")
    if report['errors']:
        raise SystemExit('Incomplete inspection. Baseline not advanced.')
    (args.output / 'state.json').write_text(json.dumps(state, sort_keys=True) + '\n')


if __name__ == '__main__':
    main()
