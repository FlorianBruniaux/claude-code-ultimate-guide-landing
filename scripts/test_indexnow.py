import unittest
from unittest.mock import patch
import indexnow as m

ROOT = m.BASE + '/'
SHA = 'a' * 40


def page(url, value='Hello', extra=''):
    return (200, f'<title>Page</title><link rel="canonical" href="{url}">{extra}'
            f'<main><h1>{value}</h1></main>', '')


def entries(*urls):
    return 200, '<urlset>' + ''.join(f'<url><loc>{u}</loc></url>' for u in urls) + '</urlset>', ''


class TestPlanner(unittest.TestCase):
    def setUp(self):
        self.map = {
            '/indexnow-release.txt': (200, SHA, ''),
            '/' + m.KEY + '.txt': (200, m.KEY, ''),
            '/robots.txt': (200, 'User-agent: *\nDisallow: /internal/', ''),
            '/sitemap-index.xml': (200, f'<sitemapindex><sitemap><loc>{ROOT}sitemap-0.xml</loc></sitemap></sitemapindex>', ''),
            '/sitemap-0.xml': entries(ROOT, ROOT + 'guide/'),
            '/': page(ROOT), '/guide/': page(ROOT + 'guide/'),
        }

    def run_plan(self, prev=None):
        with patch.object(m.request, 'build_opener', side_effect=AssertionError('network')):
            r, state = m.inspect_site(self.map.__getitem__, SHA, prev)
        self.assertEqual(r['posts'], 0)
        return r, state

    def test_baseline_and_replay(self):
        first, state = self.run_plan()
        self.assertEqual(first['eligible'], 2)
        self.assertFalse(first['candidates'])
        self.map['/'] = page(ROOT, extra='<script>build=123</script>')
        self.assertFalse(self.run_plan(state)[0]['candidates'])

    def test_counter_only_changes(self):
        def counter(value, copy):
            return page(ROOT, f'<p class="guide-stars"><span>★</span> {value} GitHub stars</p><p>{copy}</p>')
        self.map['/'] = counter(300, 'Version 9')
        _, state = self.run_plan()
        self.map['/'] = counter(301, 'Version 9')
        self.assertFalse(self.run_plan(state)[0]['candidates'])
        self.map['/'] = counter(301, 'Version 10')
        self.assertEqual(self.run_plan(state)[0]['candidates'], [ROOT])

    def test_glossary_back_link_preserves_existing_fingerprints(self):
        url = ROOT + 'glossary/example/'

        def fingerprint(count, definition='Example', href='/glossary/'):
            parser = m.Page()
            parser.feed(f'<link rel="canonical" href="{url}"><main>{definition} '
                        f'<a href="{href}">See all {count} terms</a></main>')
            return parser.evaluate(url)[1]

        original = fingerprint(210)
        self.assertIsNotNone(original)
        self.assertEqual(original, fingerprint(211))
        self.assertNotEqual(original, fingerprint(211, 'Revised'))
        self.assertNotEqual(original, fingerprint(211, href='/elsewhere/'))

    def test_change_add_remove(self):
        _, old = self.run_plan()
        self.map['/'] = page(ROOT, 'Updated')
        self.map['/new/'] = page(ROOT + 'new/')
        self.map['/sitemap-0.xml'] = entries(ROOT, ROOT + 'new/')
        report, state = self.run_plan(old)
        self.assertEqual(report['candidates'], [ROOT, ROOT + 'new/'])
        self.assertEqual(report['reviewRemoved'], [ROOT + 'guide/'])
        self.assertFalse(self.run_plan(state)[0]['candidates'])

    def test_pending_removal_survives_replay_and_clears_on_return(self):
        _, old = self.run_plan()
        self.map['/sitemap-0.xml'] = entries(ROOT)
        _, state = self.run_plan(old)
        report, state = self.run_plan(state)
        self.assertEqual(report['reviewRemoved'], [ROOT + 'guide/'])
        self.assertEqual(report['candidates'], [])
        self.map['/sitemap-0.xml'] = entries(ROOT, ROOT + 'guide/')
        report, state = self.run_plan(state)
        self.assertFalse(report['reviewRemoved'])
        self.assertFalse(state['reviewRemoved'])

    def test_transport_is_get_only(self):
        with patch.object(m.request, 'build_opener') as opener, patch.object(m.time, 'sleep'):
            response = opener.return_value.open.return_value.__enter__.return_value
            response.read.return_value = b'ok'
            response.headers.get_all.return_value = []
            m.live('/')
            req = opener.return_value.open.call_args.args[0]
            self.assertEqual((req.full_url, req.get_method(), req.data), (ROOT, 'GET', None))
            with self.assertRaises(ValueError):
                m.live('/?url=outside')
            opener.return_value.open.assert_called_once()

    def test_robots_and_canonical(self):
        urls = ['redirect/', 'alias/', 'internal/', 'blocked/', 'meta/']
        self.map['/sitemap-0.xml'] = entries(ROOT, ROOT, *(ROOT + p for p in urls))
        self.map['/redirect/'] = (301, '', '')
        self.map['/alias/'] = page(ROOT)
        self.map['/blocked/'] = (200, page(ROOT+'blocked/')[1], 'noindex, nofollow')
        self.map['/meta/'] = page(ROOT+'meta/', extra='<meta name="robots" content="NONE">')
        r, _ = self.run_plan()
        self.assertEqual(r['duplicates'], 1)
        self.assertCountEqual(r['excluded'].values(), ['robots','redirect','canonical','noindex','noindex'])

    def test_scope(self):
        for bad in ['https://other.invalid/', ROOT+'?a=1', ROOT+'#anchor', ROOT+'../', ROOT+'%2F', ROOT+'fr/drafts/x/', ROOT+'api/', ROOT+'old.html', ROOT+'private/', ROOT+'//']:
            self.assertIsNone(m.path_for(bad), bad)
        self.map['/sitemap-index.xml'] = (200, '<sitemapindex><sitemap><loc>https://other.invalid/sitemap.xml</loc></sitemap></sitemapindex>', '')
        with self.assertRaises(ValueError):
            self.run_plan()

    def test_key_and_version(self):
        for field in ('/indexnow-release.txt', '/'+m.KEY+'.txt'):
            with patch.dict(self.map, {field:(200,'unknown','')}):
                with self.assertRaises(ValueError):
                    self.run_plan()

    def test_cannot_compare_different_sites(self):
        _, base = self.run_plan()
        base['host']='other.invalid'
        with self.assertRaises(ValueError):
            self.run_plan(base)

    def test_transient_error(self):
        self.map['/guide/'] = (503, '', '')
        self.assertEqual(self.run_plan()[0]['errors'], {ROOT+'guide/':'HTTP 503'})

    def test_switch_during_crawl(self):
        def read(p):
            if p=='/guide/':
                self.map['/indexnow-release.txt']=(200,'different','')
            return self.map[p]
        with self.assertRaises(ValueError):
            m.inspect_site(read,SHA)


if __name__ == '__main__':
    unittest.main()
