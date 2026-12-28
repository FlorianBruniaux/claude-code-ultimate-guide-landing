from copy import deepcopy
from email.utils import formatdate
import json
import socket
import unittest
from unittest.mock import patch
from urllib import error

import indexnow as site
import indexnow_delivery as d
import indexnow_journal as j
import test_indexnow
from test_indexnow import ROOT, SHA, entries, page

GUIDE = ROOT + 'guide/'


class Delivery(unittest.TestCase):
    def setUp(self):
        fixture = test_indexnow.TestPlanner()
        fixture.setUp()
        self.pages = fixture.map
        self.get = self.pages.__getitem__
        self.clock = 1800000000
        self.calls, self.trace = [], []
        self.original = self.snapshot()
        self.stub = patch.object(d, 'ORIGINAL', d.digest(self.original['fingerprints']))
        self.stub.start()
        self.addCleanup(self.stub.stop)
        self.initial = self.run_delivery(None)
        self.assertEqual(self.initial['posts'], 0)
        self.assertFalse(self.record['ledger']['receipts'])
        self.seed = deepcopy(self.record)
        self.pages['/guide/'] = page(GUIDE, 'v2')

    def snapshot(self):
        return site.inspect_site(self.get, SHA)[1]

    def save(self, ledger, report):
        self.record = deepcopy(d.seal(ledger))
        self.trace.append(deepcopy(report))

    def pause(self, seconds):
        self.clock += seconds

    def send(self, urls):
        self.calls.append(urls)
        return self.answers.pop(0)

    def run_delivery(self, old, *answers):
        self.answers = list(answers)
        plan = d.prepare(self.snapshot(), deepcopy(old), SHA, self.clock)
        return d.deliver(plan, self.get, self.send, self.save, lambda: self.clock, self.pause)

    def test_reviewed_intervening_edit_deferred_until_enabled(self):
        current = self.snapshot()
        old = self.original['fingerprints'][GUIDE]
        with patch.object(d, 'REVIEWED', d.digest(current['fingerprints'])), \
                patch.object(d, 'PRE_EDIT', {GUIDE: old}):
            init = d.prepare(current, None, SHA, self.clock)
            self.assertIsNone(d.transport(SHA, SHA, init))
            self.assertEqual(init['candidates'], [])
            self.assertEqual(init['ledger']['known'], self.original['fingerprints'])
            self.assertNotEqual(current['fingerprints'][GUIDE], old)
            self.assertEqual(self.run_delivery(d.seal(init['ledger']), (200, None))['received'], 1)
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)
            self.assertEqual(self.calls, [[GUIDE]])

    def test_wrong_pre_edit_hash_blocks_bootstrap(self):
        current = self.snapshot()
        with patch.object(d, 'REVIEWED', d.digest(current['fingerprints'])), \
                patch.object(d, 'PRE_EDIT', {GUIDE: 'b' * 64}), self.assertRaises(ValueError):
            d.prepare(current, None, SHA, self.clock)

    def test_generated_date_is_not_editorial_content(self):
        def fingerprint(date, text):
            html = (f'<link rel="canonical" href="{GUIDE}"><main><p class="last-updated x">'
                    f'Last updated: <time>{date}</time></p><p>{text}</p></main>')
            p = site.Page()
            p.feed(html)
            p.close()
            return p.evaluate(GUIDE)[1]
        a, b = 'Dec 27, 2026', 'Dec 28, 2026'
        self.assertEqual(fingerprint(a, a), fingerprint(b, a))
        self.assertNotEqual(fingerprint(a, a), fingerprint(a, b))

    def test_exact_seed_only_and_missing_or_corrupt_reference(self):
        with self.assertRaises(ValueError):
            self.run_delivery(None)
        self.seed['ledger']['known'].pop(GUIDE)
        with self.assertRaises(ValueError):
            self.run_delivery(self.seed)
        self.assertFalse(self.calls)

    def test_changed_and_new_only_200_then_replay(self):
        url = ROOT + 'new/'
        self.pages['/new/'] = page(url)
        self.pages['/sitemap-0.xml'] = entries(ROOT, GUIDE, url)
        self.assertEqual(self.run_delivery(self.seed, (200, None))['received'], 2)
        self.assertEqual(self.calls, [[GUIDE, url]])
        self.assertEqual(self.record['ledger']['receipts'][url]['status'], 200)
        self.assertEqual(self.run_delivery(self.record)['posts'], 0)

    def test_202_means_key_pending_not_indexed_and_no_duplicate(self):
        report = self.run_delivery(self.seed, (202, None))
        self.assertEqual((report['keyPending'], report['received']), (1, 0))
        self.assertEqual(self.record['ledger']['receipts'][GUIDE]['status'], 202)
        self.assertFalse(self.run_delivery(self.record)['candidates'])

    def test_rejections_do_not_advance(self):
        for code in (301, 400, 403, 422):
            self.run_delivery(self.seed, (code, None))
            self.assertEqual(self.record['ledger']['known'], self.seed['ledger']['known'])
            self.assertEqual(self.record['ledger']['pending'][GUIDE]['status'], 'rejected')
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)

    def test_throttle_persists_without_sleeping_past_budget(self):
        for header in ['600', formatdate(self.clock+600, usegmt=True)]:
            self.clock = 1800000000
            self.run_delivery(self.seed, (429, header))
            self.assertEqual(self.record['ledger']['pending'][GUIDE]['after'], self.clock+600)
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)
            self.pause(600)
            self.assertEqual(self.run_delivery(self.record, (200, None))['received'], 1)

    def test_host_throttle_survives_replacement_and_new_url(self):
        for status in (429, 503):
            self.pages['/sitemap-0.xml'] = entries(ROOT, GUIDE)
            self.pages['/guide/'] = page(GUIDE, 'v2')
            self.run_delivery(self.seed, (status, '600'))
            self.pages['/guide/'] = page(GUIDE, 'v3')
            new = ROOT + 'new/'
            self.pages['/new/'] = page(new)
            self.pages['/sitemap-0.xml'] = entries(ROOT, GUIDE, new)
            self.pause(599)
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)
            self.pause(1)
            self.assertEqual(self.run_delivery(self.record, (200, None))['received'], 2)

    def test_ambiguous_delivery_survives_reversion_and_disappearance(self):
        self.run_delivery(self.seed, ('uncertain', None))
        self.pages['/sitemap-0.xml'] = entries(ROOT)
        self.run_delivery(self.record)
        self.pages['/sitemap-0.xml'] = entries(ROOT, GUIDE)
        for value in ('Hello', 'v2', 'v3', 'v2'):
            self.pages['/guide/'] = page(GUIDE, value)
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)
            self.assertEqual(self.record['ledger']['pending'][GUIDE]['status'], 'uncertain')
        self.assertEqual(self.calls, [[GUIDE]])

    def test_bootstrap_cannot_deliver_even_on_a_scheduled_rebuild(self):
        initial = d.prepare(self.original, None, SHA, self.clock)
        self.assertIsNone(d.transport(SHA, SHA, initial))
        change = d.prepare(self.snapshot(), self.seed, SHA, self.clock)
        for setting in (SHA, 'TRUE', 'false', ''):
            with self.assertRaises(ValueError):
                d.transport(setting, SHA, change)
        with self.assertRaises(ValueError):
            d.transport('true', SHA, initial)
        self.assertIs(d.transport('true', SHA, change), d.post)

    def test_bounded_retries_and_changed_page_can_recover(self):
        result = self.run_delivery(self.seed, ('offline', None), (503, '5'), (502, None))
        self.assertEqual(self.clock, 1800000007)
        self.assertEqual(result['posts'], 3)
        self.pause(3600)
        self.assertEqual(self.run_delivery(self.record)['posts'], 0)
        self.pages['/guide/'] = page(GUIDE, 'v3')
        self.assertEqual(self.run_delivery(self.record, (200, None))['received'], 1)

    def test_transient_recovery(self):
        result = self.run_delivery(self.seed, (500, None), (429, '4'), (200, None))
        self.assertEqual((result['posts'], result['received'], result['pending']), (3, 1, 0))

    def test_interrupted_or_unknown_delivery_is_held(self):
        plan = d.prepare(self.snapshot(), deepcopy(self.seed), SHA, self.clock)
        with self.assertRaises(KeyboardInterrupt):
            d.deliver(plan, self.get, lambda _: (_ for _ in ()).throw(KeyboardInterrupt()), self.save)
        for record in [self.record, None]:
            if not record:
                self.run_delivery(self.seed, ('uncertain', None))
            self.assertEqual(self.record['ledger']['pending'][GUIDE]['status'], 'uncertain')
            self.assertEqual(self.run_delivery(self.record)['posts'], 0)

    def test_no_deletions_or_resubmission_after_restoration(self):
        for status in (200, 301, 404, 410):
            self.pages['/sitemap-0.xml'] = entries(ROOT)
            self.pages['/guide/'] = (status, '', '')
            self.assertEqual(self.run_delivery(self.seed)['removed'][GUIDE],
                             status if status in (404, 410) else 'review')
            self.pages['/sitemap-0.xml'] = entries(ROOT, GUIDE)
            self.pages['/guide/'] = page(GUIDE)
            self.assertFalse(self.run_delivery(self.record)['candidates'])
        self.assertFalse(self.calls)

    def test_wrong_release_key_canonical_or_robots(self):
        for field, update in [('/indexnow-release.txt', 'wrong'), ('/'+d.KEY+'.txt', 'other'),
                              ('/robots.txt', 'User-agent: *\nDisallow: /guide/'),
                              ('/guide/', page(ROOT)[1]), ('/guide/', page(GUIDE, 'after')[1]),
                              ('/sitemap-0.xml', entries(ROOT)[1])]:
            plan = d.prepare(self.snapshot(), deepcopy(self.seed), SHA, self.clock)
            with patch.dict(self.pages, {field: (200, update, '')}), self.assertRaises(ValueError):
                d.deliver(plan, self.get, self.send, self.save)
        self.assertFalse(self.calls)

    def test_site_wide_or_untrusted_change(self):
        self.pages['/'] = page(ROOT, 'updated')
        with self.assertRaises(ValueError):
            self.run_delivery(self.seed)
        for urls in ([], [ROOT, ROOT], [ROOT+'?q=x'], ['https://other.invalid/']):
            with self.assertRaises(ValueError):
                d.post(urls)

    def test_real_wire_format_without_network(self):
        with patch.object(d.request, 'build_opener') as opener:
            send = opener.return_value.open
            res = send.return_value.__enter__.return_value
            res.status, res.headers = 202, {}
            self.assertEqual(d.post([GUIDE]), (202, None))
            req = send.call_args.args[0]
            self.assertEqual((req.full_url, req.get_method()), ('https://api.indexnow.org/indexnow', 'POST'))
            self.assertEqual(json.loads(req.data), dict(host=site.HOST, key=site.KEY,
                             keyLocation=ROOT+site.KEY+'.txt', urlList=[GUIDE]))
            for exc, expect in [(error.HTTPError(ROOT, 429, '', {'Retry-After':'60'}, None), (429, '60')),
                                (error.URLError(socket.gaierror()), ('offline', None)),
                                (TimeoutError(), ('uncertain', None))]:
                send.side_effect = exc
                self.assertEqual(d.post([GUIDE]), expect)


class Journal(unittest.TestCase):
    def setUp(self):
        self.items = []
        self.run = dict(path=j.WORKFLOW, event=next(iter(j.EVENTS)), head_branch='main',
                        head_repository=dict(full_name=j.REPO))

    def add(self, kind, n=1, **change):
        self.items.append(dict(name=f'indexnow-{kind}-v1-{n}-1', expired=False,
                          workflow_run=dict(id=n, head_branch='main', repository_id=1,
                                            head_repository_id=1), created_at=str(n)) | change)

    def get(self, path):
        return self.run if path.startswith('runs/') else dict(artifacts=self.items)

    def test_missing_and_interrupted(self):
        self.assertIsNone(j.previous(True, self.get))
        with self.assertRaises(ValueError):
            j.previous(False, self.get)
        self.add('intent')
        self.add('ledger')
        self.assertEqual(j.previous(False, self.get), ('1', 'indexnow-ledger-v1-1-1'))
        self.add('intent', 2)
        with self.assertRaises(ValueError):
            j.previous(True, self.get)
        self.add('ledger', 2, expired=True)
        with self.assertRaises(ValueError):
            j.previous(False, self.get)

    def test_unrelated_artifacts_never_authorize(self):
        self.add('intent')
        self.add('ledger')
        self.run['path'] = 'another.yml'
        with self.assertRaises(ValueError):
            j.previous(False, self.get)


if __name__ == '__main__':
    # Do not let a regression in the test fixtures send a real notification.
    with patch('socket.create_connection', side_effect=AssertionError('network disabled')):
        unittest.main()
