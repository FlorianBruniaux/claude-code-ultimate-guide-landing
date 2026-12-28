"""Delta notifications for the production workflow. No sends on first use."""
import argparse
import hashlib
import http.client
import json
import os
from pathlib import Path
import re
import socket
import time
from email.utils import parsedate_to_datetime
from urllib import error, request, robotparser

import indexnow as site

ENDPOINT = 'https://api.indexnow.org/indexnow'
# Frozen from the independently verified production inventory. Never derived
# from a preview cache at runtime. A lost checkpoint cannot cause a backfill.
# Same 501 pages normalized without the generated chapter date. Only these
# three reviewed editorial updates landed between the inventory and deployment.
ORIGINAL = '3d1c7eda6cd97a695db2a96a387adea1daf99e553dadc58556f8168c68b952b8'
REVIEWED = '17b6a0db75bdf85a5ad410fa2164076161c8c31fe61f1a3d6bd721e6b1b9f470'
PRE_EDIT = {
    'https://cc.bruniaux.com/changelog/': '59901747cbb91526139b63f72b18cad23f925cc4bdb1def3946c103fe822b679',
    'https://cc.bruniaux.com/guide/memory-systems/': '85d5f78e6cda4b925e8d9996f7f91f57f90b1ca10bc22215f5055a6ab126dd7a',
    'https://cc.bruniaux.com/guide/ultimate-guide/08-mcp/': '3cc974300a25a27f8e390295693ad5ff443b3499afc62e77f18afa1864432d4a',
}
HOST, BASE, KEY = site.HOST, site.BASE, site.KEY
ROOT = BASE + '/'
MAX_ATTEMPTS = 3
WORK = Path('.indexnow/live')
PLAN = WORK / 'intent.json'
OUT = WORK / 'result'
PREVIOUS = WORK / 'previous' / 'ledger.json'


def digest(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(obj, sort_keys=True) + '\n')
    tmp.replace(path)


def validate(fps):
    if (not isinstance(fps, dict) or ROOT not in fps or
            not all(site.path_for(url) and re.fullmatch('[a-f0-9]{64}', value)
                    for url, value in fps.items())):
        raise ValueError('Invalid host, URL or fingerprint')


def seal(ledger):
    return {'ledger': ledger, 'digest': digest(ledger)}


def restore(record):
    ledger = record['ledger']
    if (record['digest'] != digest(ledger) or ledger['host'] != HOST or
            ledger['original'] != ORIGINAL or ledger['schema'] != 1):
        raise ValueError('Incompatible or damaged delivery ledger')
    validate(ledger['known'])
    for url, item in ledger['pending'].items():
        if not site.path_for(url) or not re.fullmatch('[a-f0-9]{64}', item['hash']):
            raise ValueError('Invalid pending URL')
    return ledger


def prepare(snapshot, prior, release, now):
    fps = snapshot['fingerprints']
    validate(fps)
    if (snapshot['host'] != HOST or snapshot['schema'] != site.SCHEMA or
            snapshot['release'] != release or not re.fullmatch('[a-f0-9]{40}(:[0-9]+:[0-9]+)?', release)):
        raise ValueError('Unexpected production snapshot')
    if prior is None:
        # Seed the original state, never mark intervening edits as delivered.
        # Both inventories are pinned. A different inventory still fails closed.
        if digest(fps) == REVIEWED and PRE_EDIT.keys() <= fps.keys():
            fps = {**fps, **PRE_EDIT}
        if digest(fps) != ORIGINAL:
            raise ValueError('Missing live reference. Stop and reconcile. No backfill.')
        ledger = dict(schema=1, host=HOST, original=ORIGINAL, known=dict(fps),
                      receipts={}, pending={}, removed={}, notBefore=0)
    else:
        ledger = restore(prior)
    ledger['release'] = release
    known, pending = ledger['known'], ledger['pending']
    # Preserve the last known fingerprint, including when a URL disappears.
    ledger['removed'] = {u: ledger['removed'].get(u, 'review') for u in sorted(set(known) - set(fps))}
    # An interrupted request holds the URL, even across a revert or deletion.
    for url, item in list(pending.items()):
        if url not in fps and item['status'] != 'uncertain':
            del pending[url]
    for url, value in fps.items():
        if pending.get(url, {}).get('status') == 'uncertain':
            continue
        if known.get(url) == value:
            pending.pop(url, None)
        elif pending.get(url, {}).get('hash') != value:
            pending[url] = dict(hash=value, kind='changed' if url in known else 'new',
                                status='ready', attempts=0, after=0)
    candidates = sorted(u for u, p in pending.items() if u in fps and
                        p['status'] in ('ready', 'retry') and max(p['after'], ledger['notBefore']) <= now)
    # A site-wide fingerprint migration must not turn into a historical replay.
    if len(candidates) > 10000 or set(known).issubset(candidates):
        raise ValueError('Unexpected full-site change, no backfill')
    return dict(ledger=ledger, candidates=candidates, baseline=prior is None, observed=len(fps))


def guard(get, release):
    if (site.required(get, '/indexnow-release.txt').strip() != release or
            site.required(get, '/' + KEY + '.txt').rstrip('\r\n') != KEY):
        raise ValueError('Live key or release mismatch')


def recheck(get, release, changes):
    guard(get, release)
    rules = robotparser.RobotFileParser()
    rules.parse(site.required(get, '/robots.txt').splitlines())
    listed = set(site.inventory(get))
    for url, value in changes.items():
        path = site.path_for(url)
        if not path or url not in listed or not all(rules.can_fetch(bot, url)
                                                for bot in ('*', 'Bingbot', 'YandexBot')):
            raise ValueError('URL no longer eligible')
        code, html, headers = get(path)
        page = site.Page()
        page.feed(html)
        page.close()
        if code != 200 or page.evaluate(url, headers)[1] != value:
            raise ValueError('Changed, redirected or no longer canonical')
    guard(get, release)


def post(urls):
    if (not 0 < len(urls) <= 10000 or sorted(set(urls)) != urls or
            not all(site.path_for(url) for url in urls)):
        raise ValueError('Invalid notification set')
    body = dict(host=HOST, key=KEY, keyLocation=ROOT + KEY + '.txt', urlList=urls)
    req = request.Request(ENDPOINT, data=json.dumps(body).encode(), method='POST',
                          headers={'Content-Type': 'application/json; charset=utf-8'})
    try:
        with request.build_opener(site.NoRedirect).open(req, timeout=20) as res:
            return res.status, res.headers.get('Retry-After')
    except error.HTTPError as exc:
        return exc.code, exc.headers.get('Retry-After')
    except (OSError, http.client.HTTPException) as exc:
        # A lost response could hide an accepted request. Never blindly replay.
        reason = getattr(exc, 'reason', exc)
        return ('offline' if isinstance(reason, (socket.gaierror, ConnectionRefusedError))
                else 'uncertain'), None


def backoff(header, now, attempt):
    delay = 2 ** attempt
    if header:
        try:
            delay = max(delay, int(header) if header.strip().isdigit()
                        else int(parsedate_to_datetime(header).timestamp()) - now)
        except (ValueError, TypeError, OverflowError):
            pass
    return delay


def deliver(plan, get, send, save, clock=time.time, sleep=time.sleep):
    ledger, urls = plan['ledger'], plan['candidates']
    pending, release = ledger['pending'], ledger['release']
    if urls and int(clock()) < ledger['notBefore']:
        raise ValueError('Host still rate limited')
    if any(pending[u]['status'] not in ('ready', 'retry') or
           pending[u]['attempts'] >= MAX_ATTEMPTS or pending[u]['after'] > int(clock()) or
           pending[u]['hash'] == ledger['known'].get(u) for u in urls):
        raise ValueError('Unsafe notification plan')
    report = dict(host=HOST, mode='delta', release=release, baseline=plan['baseline'],
                  eligible=plan['observed'], candidates=urls, posts=0, responses=[],
                  received=0, keyPending=0, removedSent=0)
    save(ledger, report)
    guard(get, release)
    for url in ledger['removed']:
        # No deletion notifications, even with a confirmed 404/410.
        code, _, _ = get(site.path_for(url))
        ledger['removed'][url] = code if code in (404, 410) else 'review'
    while urls:
        changes = {u: pending[u]['hash'] for u in urls}
        recheck(get, release, changes)
        for u in urls:
            pending[u]['status'] = 'uncertain'
            pending[u]['attempts'] += 1
        report['posts'] += 1
        save(ledger, report)
        code, header = send(urls)
        now = int(clock())
        report['responses'].append(dict(status=code, at=now))
        if code in (200, 202):
            for u in urls:
                ledger['known'][u] = pending.pop(u)['hash']
                ledger['receipts'][u] = dict(hash=ledger['known'][u], status=code, at=now)
            report['received' if code == 200 else 'keyPending'] = len(urls)
            break
        retry = code == 'offline' or code == 429 or (isinstance(code, int) and 500 <= code < 600)
        attempt = max(pending[u]['attempts'] for u in urls)
        delay = backoff(header, now, attempt)
        if code == 429 or (code == 503 and header):
            ledger['notBefore'] = max(ledger['notBefore'], now + delay)
        for u in urls:
            status = 'uncertain' if code == 'uncertain' else 'rejected'
            if retry:
                status = 'retry' if pending[u]['attempts'] < MAX_ATTEMPTS else 'exhausted'
            pending[u].update(status=status, after=now + delay, response=code)
        save(ledger, report)
        if not retry or delay > 10 or attempt >= MAX_ATTEMPTS:
            break
        sleep(delay)
        if int(clock()) < now + delay:
            break
    report.update(pending=len(pending), removed=ledger['removed'], notBefore=ledger['notBefore'])
    save(ledger, report)
    return report


def persist(ledger, report):
    write(OUT / 'ledger.json', seal(ledger))
    write(OUT / 'delivery.json', report)


def transport(setting, sha, plan):
    if setting == 'true' and not plan['baseline']:
        return post
    if (re.fullmatch('[a-f0-9]{40}', sha) and setting == sha and plan['baseline']
            and not plan['candidates'] and plan['ledger']['release'].split(':')[0] == sha
            and digest(plan['ledger']['known']) == ORIGINAL):
        return None
    raise ValueError('Only literal true may deliver. Initialization must be empty.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('stage', choices=['plan', 'deliver'])
    args = parser.parse_args()
    env = os.environ
    if (env.get('GITHUB_ACTIONS') != 'true' or env.get('INDEXNOW_ENABLED') != 'true' or
            env.get('GITHUB_REPOSITORY') != 'FlorianBruniaux/claude-code-ultimate-guide-landing'):
        raise SystemExit('Not an enabled production workflow')
    release = env['LIVE_RELEASE']
    if args.stage == 'plan':
        previous = json.loads(PREVIOUS.read_bytes()) if env['PREVIOUS_RUN'] else None
        snapshot = json.loads(Path('.indexnow/state.json').read_bytes())
        plan = prepare(snapshot, previous, release, int(time.time()))
        transport(env['INDEXNOW_SETTING'], env['GITHUB_SHA'], plan)
        write(PLAN, plan)
        print(f"{HOST}: {plan['observed']} eligible, {len(plan['candidates'])} changes")
    else:
        plan = json.loads(PLAN.read_bytes())
        if plan['ledger']['release'] != release:
            raise SystemExit('Wrong production release')
        send = transport(env['INDEXNOW_SETTING'], env['GITHUB_SHA'], plan)
        report = deliver(plan, site.live, send, persist)
        print(json.dumps(report, sort_keys=True))
        if report['pending']:
            raise SystemExit('Check pending notifications before any manual action')


if __name__ == '__main__':
    main()
