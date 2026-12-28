#!/usr/bin/env python3
"""Check published link targets, including interactive datasets. Python stdlib + curl.

Offline: --dist dist --guide-root ../claude-code-ultimate-guide
Online:  --site https://cc.bruniaux.com --external
Exit 1: broken targets. Exit 2: incomplete inventory or unexplained HTTP failures.
External access/transport warnings are never verified links. --strict fails on them.
"""
import argparse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import threading
import time
from urllib.parse import quote, unquote, urljoin, urlsplit, urlunsplit
import xml.etree.ElementTree as ET

SITE = 'https://cc.bruniaux.com'
LANDING = 'FlorianBruniaux/claude-code-ultimate-guide-landing'
GUIDE = 'FlorianBruniaux/claude-code-ultimate-guide'
DATASETS = ['/api/questions.json', '/search-index.json', '/api/link-targets.json']


def normalize(raw, base):
    if not isinstance(raw, str) or not raw.strip() or raw.startswith('#'):
        return None
    if any(marker in raw for marker in ('${', '<', '>', '\\')):
        return None
    parts = urlsplit(urljoin(base, unescape(raw).strip()))
    if parts.scheme not in ('http', 'https') or not parts.hostname or parts.username:
        return None
    return urlunsplit((parts.scheme, parts.netloc, parts.path or '/', parts.query, ''))


def js_links(source):
    # Inspect href literals only; arbitrary strings can be code examples or templates.
    return re.findall(r'\bhref\s*[:=]\s*["\']([^"\'<>]+)["\']', source)


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.scripts, self.inline = [], [], []
        self.in_script = False
        self.archives = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == 'template' and 'data-archive' in attrs:
            self.archives.append(attrs['data-archive'] or '')
        if tag in ('a', 'area'):
            self.links.extend(attrs[key] for key in ('href', 'xlink:href') if attrs.get(key))
        if attrs.get('data-guide-url'):
            self.links.append(attrs['data-guide-url'])
        if tag == 'script':
            self.in_script = True
            if attrs.get('src'):
                self.scripts.append(attrs['src'])
        if tag == 'meta' and attrs.get('http-equiv', '').lower() == 'refresh':
            match = re.search(r'url\s*=\s*(.*)', attrs.get('content', ''), re.I)
            if match:
                self.links.append(match[1].strip('"\''))

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_script = False

    def handle_data(self, value):
        if self.in_script:
            self.inline.append(value)


def dataset_links(data):
    if isinstance(data, list):
        for item in data:
            yield from dataset_links(item)
    elif isinstance(data, dict):
        for key, value in data.items():
            if key in ('url', 'href', 'doc_url', 'official_doc') and isinstance(value, str):
                yield value
            elif key == 'source_file' and isinstance(value, str):
                yield f'https://github.com/{LANDING}/blob/main/{value}'
            elif key == 'urls' and isinstance(value, list):
                yield from value
            elif isinstance(value, (dict, list)):
                yield from dataset_links(value)


def exact_path(root, relative):
    """Also reject case mismatches on case-insensitive developer filesystems."""
    current = root
    for part in Path(relative).parts:
        if part in ('.', '..') or not current.is_dir():
            return None
        if part not in {child.name for child in current.iterdir()}:
            return None
        current /= part
    return current


def github_path(url):
    parsed = urlsplit(url)
    parts = unquote(parsed.path).strip('/').split('/')
    if parsed.hostname == 'github.com' and len(parts) >= 5 and parts[2] in ('blob', 'tree'):
        return '/'.join(parts[:2]), '/'.join(parts[4:]), False, parts[3]
    if parsed.hostname == 'raw.githubusercontent.com' and len(parts) >= 4:
        return '/'.join(parts[:2]), '/'.join(parts[3:]), True, parts[2]
    return None


def check_github_tree(url, tree):
    """A complete tree verifies both present and missing paths at its exact ref."""
    gh = github_path(url)
    if not gh or tree is None:
        return None
    _, path, raw, _ = gh
    kind = tree.get(path.rstrip('/'))
    exists = kind == 'blob' if raw else kind in ('blob', 'tree')
    return {'url': url, 'classification': 'github-tree-ok' if exists else 'broken',
            'evidence': 'exact GitHub tree path' if exists else 'missing GitHub tree path'}


FDA_BLOCK_PATH = '/apology_objects/abuse-detection-apology.html'


def fda_block_redirect(url, effective_url):
    original, final = urlsplit(url), urlsplit(effective_url)
    return (original.hostname in ('fda.gov', 'www.fda.gov')
            and final.hostname in ('fda.gov', 'www.fda.gov')
            and final.path == FDA_BLOCK_PATH and original.path != FDA_BLOCK_PATH)


def classify(status, error=False, effective_url='', url=''):
    if error:
        return 'unverified'
    if status == 404 and fda_block_redirect(url, effective_url):
        return 'unverified'
    if status in (404, 410):
        return 'broken'
    return 'http-ok' if status in (200, 206) else 'unverified'


def final_headers(raw):
    """Use only the last response, not a redirect or proxy's headers."""
    block = re.split(r'\r?\n\r?\n', raw.strip())[-1]
    return {key.strip().lower(): value.strip() for line in block.splitlines()
            if ':' in line for key, value in [line.split(':', 1)]}


def is_reddit(url):
    return urlsplit(url).hostname in ('reddit.com', 'www.reddit.com', 'old.reddit.com')


def restriction_reason(url, status, effective_url, headers, content=''):
    if status == 404 and fda_block_redirect(url, effective_url):
        return 'FDA crawler-protection redirect'
    # A real not-found response wins even when its template mentions a CDN/WAF.
    if status in (404, 410):
        return None
    if fda_block_redirect(url, effective_url):
        return 'FDA crawler-protection redirect'
    if headers.get('x-amzn-waf-action', '').lower() in ('challenge', 'captcha'):
        return 'AWS WAF ' + headers['x-amzn-waf-action'].lower()
    if headers.get('cf-mitigated', '').lower() == 'challenge':
        return 'Cloudflare challenge'
    # Specific challenge markup, not generic words such as "JavaScript" or "bot".
    if '/cdn-cgi/challenge-platform/' in content or '_cf_chl_opt' in content:
        return 'Cloudflare challenge markup'
    if re.search(r'<title\b[^>]*>\s*Vercel Security Checkpoint\s*</title>', content, re.I):
        return 'Vercel security checkpoint'
    if is_reddit(effective_url):
        if re.search(r'<title\b[^>]*>\s*Reddit\s*-\s*Prove your humanity\s*</title>', content, re.I):
            return 'Reddit browser challenge'
        if (re.search(r'<title\b[^>]*>\s*Reddit\s*</title>', content, re.I)
                and not re.search(r'<h1\b', content, re.I)):
            return 'Reddit shell only, post unconfirmed'
    if (urlsplit(effective_url).hostname in ('x.com', 'twitter.com')
            and re.search(r'<title\b[^>]*>\s*X\s*</title>', content, re.I)
            and 'JavaScript is not available' in content):
        return 'X JavaScript shell only, content unconfirmed'
    # SiteGround documents these dedicated challenge routes and browser title.
    if (any(path in content or path in urlsplit(effective_url).path
            for path in ('/.well-known/sgcaptcha/', '/.well-known/captcha/'))
            or re.search(r'<title>\s*Robot Challenge Screen\s*</title>', content, re.I)):
        return 'SiteGround browser challenge'
    return {401: 'HTTP authentication required', 403: 'HTTP access denied',
            429: 'HTTP rate limited', 999: 'HTTP nonstandard access denial'}.get(status)


def apply_access_policy(record, site=SITE):
    """Restrictions can warn only outside the site being checked."""
    record = dict(record)
    # Treat every port and spelling of our hostname as internal for failure policy.
    external = ((urlsplit(record['url']).hostname or '').rstrip('.')
                != (urlsplit(site).hostname or '').rstrip('.'))
    if (external and record.get('access_restriction') and not record.get('curl_exit_code')
            and record['classification'] != 'broken'):
        record['classification'] = 'access-limited'
    elif (external and record['classification'] == 'unverified' and record.get('status') == 0
          and record.get('http_fallback') == 'HTTP/1.1'
          and record.get('curl_exit_code') in (16, 28, 52, 56, 92)
          and any(attempt.get('curl_exit_code') in (16, 92) for attempt in record.get('attempts', []))):
        record['classification'] = 'transport-limited'
        record['transport_restriction'] = 'HTTP/2 protocol failure; HTTP/1.1 retry also failed'
    elif (external and record['classification'] == 'unverified' and record.get('status') == 0
          and len([attempt for attempt in record.get('attempts', [])
                   if attempt.get('method') == 'GET' and attempt.get('status') == 0
                   and attempt.get('curl_exit_code') == 28]) == 3
          and all(attempt.get('status') == 0 and attempt.get('curl_exit_code') == 28
                  for attempt in record.get('attempts', []) if attempt.get('method') == 'GET')):
        record['classification'] = 'transport-limited'
        record['transport_restriction'] = 'External connection timed out on three GET attempts'
    return record


_rate_lock = threading.Lock()
_next_request = {}


def request(url, body=False, method='GET', http1=False):
    host = urlsplit(url).netloc
    with _rate_lock:
        now = time.monotonic()
        start = max(now, _next_request.get(host, now))
        _next_request[host] = start + (0.7 if host == 'github.com' else 0.15)
    time.sleep(max(0, start - time.monotonic()))
    args = ['curl', '--silent', '--show-error', '--location', '--globoff',
            '--proto', '=http,https', '--proto-redir', '=http,https',
            '--max-redirs', '8', '--connect-timeout', '8', '--max-time', '25',
            '--user-agent', 'CCGuide-LinkCheck/1.0', '--compressed',
            '--write-out', '\n%{json}']
    if urlsplit(url).hostname == 'api.github.com' and os.environ.get('GITHUB_TOKEN'):
        args += ['--header', 'Authorization: Bearer ' + os.environ['GITHUB_TOKEN']]
    if method == 'HEAD':
        args += ['--head']
    if http1:
        args += ['--http1.1']
    if not body:
        # Check the representation served to readers. Some pages, including
        # GitHub's general terms, return 500 for curl's default Accept: */*.
        # Keep sitemap, dataset and GitHub tree requests unchanged.
        args += ['--header', 'Accept: text/html, application/xhtml+xml;q=0.9, */*;q=0.8']
    with tempfile.TemporaryDirectory(prefix='guide-link-') as temporary:
        headers_path = Path(temporary) / 'headers'
        response_path = Path(temporary) / 'response'
        args += ['--dump-header', str(headers_path)]
        if not body:
            args += ['--output', '/dev/null' if method == 'HEAD' else str(response_path)]
        result = subprocess.run(args + [url], capture_output=True, text=True)
        content, _, metadata = result.stdout.rpartition('\n')
        headers = final_headers(headers_path.read_text(errors='replace')) if headers_path.exists() else {}
        sample = content[:65536] if body else ''
        if response_path.exists():
            with response_path.open('rb') as response:
                sample = response.read(65536).decode('utf-8', errors='replace')
    try:
        meta = json.loads(metadata)
    except ValueError:
        meta = {}
    status = meta.get('http_code', 0)
    effective_url = meta.get('url_effective', url)
    reason = restriction_reason(url, status, effective_url, headers, sample)
    classification = classify(status, result.returncode != 0, effective_url, url)
    if reason and classification == 'http-ok':
        classification = 'unverified'  # A challenge answered with 200 is not page evidence.
    return {'url': url, 'status': status, 'method': method,
            'classification': classification, 'curl_exit_code': result.returncode,
            'effective_url': effective_url, 'error': result.stderr[-300:],
            **({'access_restriction': reason} if reason else {}),
            **({'retry_after': headers['retry-after']} if 'retry-after' in headers else {}),
            **({'response_diagnostic': {
                'content_type': headers.get('content-type', ''), 'server': headers.get('server', ''),
                'title': (re.search(r'<title[^>]*>(.*?)</title>', sample, re.I | re.S).group(1).strip()[:160]
                          if re.search(r'<title[^>]*>(.*?)</title>', sample, re.I | re.S) else ''),
                'script_paths': [urlsplit(src).path for src in re.findall(
                    r'<script[^>]*src=["\']([^"\']+)', sample, re.I)[:5]],
            }} if status == 202 and not reason else {}),
            **({'http_fallback': 'HTTP/1.1'} if http1 else {})}, content


def check_http(url):
    record, _ = request(url, method='HEAD')
    attempts = [dict(record)]
    # A rate limit is inconclusive. Do not retry immediately with another verb.
    # A successful HEAD can hide a browser challenge or a JavaScript-only shell.
    destination = record.get('effective_url', url)
    inspect_body = is_reddit(destination) or urlsplit(destination).hostname in ('x.com', 'twitter.com')
    if record['status'] != 429 and (record['classification'] != 'http-ok' or inspect_body):
        record, _ = request(url)  # Never classify a HEAD-only failure as a dead link.
        attempts.append(dict(record))
        for delay in (1, 3):
            transient = (record['status'] == 0 and record.get('curl_exit_code') in (7, 28, 52, 56)
                         or record['status'] in (408, 425, 500, 502, 503, 504))
            if not transient or record.get('access_restriction'):
                break
            retry_after = record.get('retry_after', '')
            if retry_after and (not retry_after.isdigit() or int(retry_after) > 5):
                break
            time.sleep(max(delay, int(retry_after or 0)))
            record, _ = request(url)
            attempts.append(dict(record))
    if record.get('curl_exit_code') in (16, 92):
        record, _ = request(url, http1=True)
        attempts.append(dict(record))
    if len(attempts) > 1:
        record['attempts'] = attempts
    return record


def request_inventory(url, retry_log):
    """Retry transient inventory failures, but never accept a missing input."""
    attempts = []
    for attempt in range(3):
        record, content = request(url, body=True)
        attempts.append(dict(record))
        if record['classification'] == 'http-ok':
            break
        if record['status'] not in (0, 408, 425, 500, 502, 503, 504) or attempt == 2:
            break
        retry_after = record.get('retry_after', '')
        # Do not retry sooner than a server asks, or wait indefinitely in CI.
        if retry_after and (not retry_after.isdigit() or int(retry_after) > 5):
            break
        time.sleep(max((1, 3)[attempt], int(retry_after or 0)))
    if len(attempts) > 1:
        with _rate_lock:
            retry_log.append({'url': url, 'attempts': attempts})
    return record, content


def collect(dist=None, site=SITE, inventory_retries=None):
    inventory_retries = [] if inventory_retries is None else inventory_retries
    references = defaultdict(set)
    scripts = set()
    documents = 0

    def add(raw, origin):
        target = normalize(raw, origin)
        if target:
            references[target].add(origin)

    def read_archives(url, paths):
        # The changelog loads older release notes from local JSON. Their
        # relative links resolve against the document, not the JSON file.
        if not paths or url != site + '/changelog/':
            return
        archives = {}
        for path in paths:
            match = re.fullmatch(r'/changelog/entries/([\d-]+)\.[a-f0-9]{16}\.json', path)
            if not match or match[1] in archives:
                raise ValueError(f'Invalid changelog archive path: {path}')
            archives[match[1]] = site + path
        with ThreadPoolExecutor(max_workers=4) as pool:
            for anchor, data in zip(archives, pool.map(read, archives.values())):
                entry = json.loads(data)
                if (not isinstance(entry, dict) or entry.get('anchor') != anchor
                        or not isinstance(entry.get('html'), str)
                        or not entry['html'].strip().startswith('<article ')
                        or not entry['html'].strip().endswith('</article>')):
                    raise ValueError(f'Invalid changelog archive entry: {anchor}')
                article = Page()
                article.feed(entry['html'])
                for raw in article.links:
                    add(raw, url + '#' + anchor)

    def read(url):
        if dist:
            path = exact_path(dist, unquote(urlsplit(url).path).lstrip('/'))
            if path and path.is_dir():
                path /= 'index.html'
            if not path or not path.is_file():
                raise ValueError(f'Missing inventory input: {url}')
            return path.read_text()
        record, content = request_inventory(url, inventory_retries)
        if record['classification'] != 'http-ok':
            raise ValueError(f'Cannot inventory {url}: HTTP {record["status"]}')
        return content

    if dist:
        page_urls = [site + '/' + str(p.relative_to(dist)).removesuffix('index.html')
                     for p in sorted(dist.rglob('*.html')) if p.name != '404.html']
    else:
        pending, page_urls, seen = [site + '/sitemap-index.xml'], [], set()
        while pending:
            sitemap = pending.pop()
            if sitemap in seen:
                continue
            seen.add(sitemap)
            xml = ET.fromstring(read(sitemap))
            targets = [node.text for node in xml.iter() if node.tag.endswith('}loc') or node.tag == 'loc']
            if xml.tag.endswith('sitemapindex'):
                pending.extend(targets)
            else:
                page_urls.extend(targets)
        if not page_urls:
            raise ValueError('Sitemap has no pages')
    with ThreadPoolExecutor(max_workers=6) as pool:
        for url, content in zip(page_urls, pool.map(read, page_urls)):
            add(url, 'page inventory')
            parser = Page()
            parser.feed(content)
            read_archives(url, parser.archives)
            documents += 1
            for raw in parser.links + js_links('\n'.join(parser.inline)):
                add(raw, url)
            for raw in parser.scripts:
                target = normalize(raw, url)
                if target and urlsplit(target).netloc == urlsplit(site).netloc:
                    scripts.add(target)
    if not dist:
        seen_pages = set(page_urls)
        while True:
            extra = sorted(url for url in references if url not in seen_pages
                           and urlsplit(url).netloc == urlsplit(site).netloc
                           and urlsplit(url).path.endswith('/') and not urlsplit(url).query)
            if not extra:
                break
            seen_pages.update(extra)
            with ThreadPoolExecutor(max_workers=6) as pool:
                for url, (record, content) in zip(extra, pool.map(
                        lambda u: request_inventory(u, inventory_retries), extra)):
                    if record['classification'] != 'http-ok':
                        raise ValueError(f'Cannot inventory linked page {url}: HTTP {record["status"]}')
                    parser = Page()
                    parser.feed(content)
                    read_archives(url, parser.archives)
                    documents += 1
                    for raw in parser.links + js_links('\n'.join(parser.inline)):
                        add(raw, url)
                    for raw in parser.scripts:
                        target = normalize(raw, url)
                        if target and urlsplit(target).netloc == urlsplit(site).netloc:
                            scripts.add(target)
    with ThreadPoolExecutor(max_workers=6) as pool:
        for url, content in zip(sorted(scripts), pool.map(read, sorted(scripts))):
            for raw in js_links(content):
                add(raw, url)
    for path in DATASETS:
        url = site + path
        add(url, 'interactive dataset')
        for raw in dataset_links(json.loads(read(url))):
            add(raw, url)
    return references, documents


def check_local(url, dist, roots, site=SITE):
    parsed = urlsplit(url)
    if parsed.netloc == urlsplit(site).netloc:
        target = exact_path(dist, unquote(parsed.path).lstrip('/'))
        if target and target.is_dir():
            target /= 'index.html'
        exists = bool(target and target.is_file())
    else:
        gh = github_path(url)
        if not gh or gh[0] not in roots or gh[3] != 'main':
            return None
        target = exact_path(roots[gh[0]], gh[1])
        exists = bool(target and (target.is_file() if gh[2] else target.exists()))
    return {'url': url, 'classification': 'local-ok' if exists else 'broken',
            'evidence': 'exact local path' if exists else 'missing local target'}


def report_exit_code(report, strict=False):
    counts = report['counts']
    if counts.get('broken'):
        return 1
    if (not report['inventory_complete'] or counts.get('unverified')
            or (strict and any(counts.get(label) for label in ('access-limited', 'transport-limited')))):
        return 2
    return 0


def write_report(report, path, strict=False):
    report['exit_code'] = report_exit_code(report, strict)
    report['strict'] = strict
    report['result'] = ('failed' if report['exit_code'] else
                        'passed-with-warnings' if any(report['counts'].get(label)
                            for label in ('access-limited', 'transport-limited')) else 'passed')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.with_suffix('.json').write_text(json.dumps(report, indent=2) + '\n')
    lines = ['# Link check', '',
             f'{report["documents"]} HTML documents; {report["targets"]} distinct targets.', '',
             f'Result: **{report["result"]}**. Inventory complete: {report["inventory_complete"]}.', '',
             str(report['counts']), '',
             'External access and transport warnings are not verified links. '
             'Broken targets, unexplained failures and incomplete inventories fail the check.', '']
    if report.get('error'):
        lines += ['## Inventory error', '', report['error'], '']
    for label, title in [('broken', 'Broken'), ('unverified', 'Unexplained failures'),
                         ('access-limited', 'External access warnings'),
                         ('transport-limited', 'External transport warnings')]:
        lines += ['## ' + title, '']
        for record in sorted(report['records'], key=lambda item: -len(item.get('sources', []))):
            if record['classification'] == label:
                detail = (record.get('access_restriction') or record.get('transport_restriction')
                          or record.get('error') or record.get('evidence', ''))
                lines.append(f'- {record.get("status", record.get("evidence"))}: {record["url"]} '
                             f'({detail}; {len(record["sources"])} sources, first: {record["sources"][0]})')
        lines.append('')
    path.with_suffix('.md').write_text('\n'.join(lines))
    print(json.dumps({key: report[key] for key in ('documents', 'targets', 'counts', 'result', 'exit_code')}))
    return report['exit_code']


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', type=Path)
    parser.add_argument('--site', default=SITE)
    parser.add_argument('--guide-root', type=Path, default=Path('../claude-code-ultimate-guide'))
    parser.add_argument('--external', action='store_true')
    parser.add_argument('--strict', action='store_true', help='Also fail on external access/transport warnings')
    parser.add_argument('--report', type=Path, default=Path('link-check'))
    args = parser.parse_args(argv)
    inventory_retries = []
    try:
        refs, documents = collect(args.dist, args.site.rstrip('/'), inventory_retries=inventory_retries)
    except (OSError, ValueError, ET.ParseError) as error:
        return write_report({'inventory_complete': False, 'documents': 0, 'targets': 0,
                             'counts': {}, 'records': [], 'error': str(error),
                             'inventory_retries': inventory_retries}, args.report, args.strict)
    roots = {LANDING: Path(__file__).resolve().parents[1], GUIDE: args.guide_root.resolve()}
    records, remote = [], []
    trees = {}
    if not args.dist:
        revisions = sorted({(gh[0], gh[3]) for url in refs if (gh := github_path(url))})
        for repo, ref in revisions:
            response, body = request(f'https://api.github.com/repos/{repo}/git/trees/{quote(ref, safe="")}?recursive=1', body=True)
            if response['classification'] == 'http-ok':
                tree = json.loads(body)
                if not tree.get('truncated'):
                    trees[(repo, ref)] = {entry['path']: entry['type'] for entry in tree.get('tree', [])}
    for url in sorted(refs):
        result = check_local(url, args.dist, roots, args.site) if args.dist else None
        gh = github_path(url)
        if result is None and gh:
            result = check_github_tree(url, trees.get((gh[0], gh[3])))
        if result:
            records.append(result)
        elif args.external or urlsplit(url).netloc == urlsplit(args.site).netloc:
            remote.append(url)
        else:
            records.append({'url': url, 'classification': 'not-checked'})
    with ThreadPoolExecutor(max_workers=8) as pool:
        for record in pool.map(check_http, remote):
            records.append(apply_access_policy(record, args.site))
    for record in records:
        record['sources'] = sorted(refs[record['url']])
    counts = dict(Counter(r['classification'] for r in records))
    report = {'checked_at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
              'inventory_complete': True, 'documents': documents, 'targets': len(refs),
              'counts': counts, 'records': records, 'inventory_retries': inventory_retries}
    return write_report(report, args.report, args.strict)


if __name__ == '__main__':
    try:
        raise SystemExit(main())
    except (OSError, ValueError, ET.ParseError) as error:
        print(f'Link inventory incomplete: {error}')
        raise SystemExit(2)
