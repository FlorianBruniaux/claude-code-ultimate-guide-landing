import importlib.util
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('links', Path(__file__).with_name('check-links.py'))
links = importlib.util.module_from_spec(spec)
spec.loader.exec_module(links)


class LinkChecks(unittest.TestCase):
    def test_interstitials_are_not_evidence_of_a_post(self):
        reddit = 'https://www.reddit.com/r/example/comments/123/'
        other = 'https://example.org/'
        for url, page in [(reddit, '<title>Reddit - Prove your humanity</title>'),
                          (reddit, '<title>Reddit</title>'),
                          ('https://x.com/search', '<title>X</title><h1>JavaScript is not available</h1>'),
                          (other, '<title>Vercel Security Checkpoint</title>')]:
            self.assertTrue(links.restriction_reason(url, 200, url, {}, page))
            for status in (404, 410):
                self.assertIsNone(links.restriction_reason(url, status, url, {}, page))
        self.assertIsNone(links.restriction_reason(reddit, 200, reddit, {}, '<title>Reddit</title><h1>Post</h1>'))
        self.assertIsNone(links.restriction_reason(other, 200, other, {}, '<title>Reddit</title>'))
        ok = {'classification': 'http-ok', 'status': 200, 'effective_url': reddit}
        challenge = dict(ok, classification='unverified', access_restriction='Reddit browser challenge', url=reddit)
        with patch.object(links, 'request', side_effect=[(ok, ''), (challenge, '')]) as request:
            record = links.check_http(reddit)
            self.assertEqual(len(record['attempts']), 2)
            request.assert_called_with(reddit)
            self.assertEqual(links.apply_access_policy(record)['classification'], 'access-limited')
        with patch.object(links, 'request', return_value=({'classification': 'unverified', 'status': 429}, '')) as request:
            links.check_http(reddit)
            self.assertEqual(request.call_count, 1)

    def test_archived_changelog_links_are_included_and_incomplete_inventories_fail(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for path in links.DATASETS:
                dataset = root / path.lstrip('/')
                dataset.parent.mkdir(parents=True, exist_ok=True)
                dataset.write_text('{}')
            rel = '/changelog/entries/100---2025-01-09.0123456789abcdef.json'
            archive = root / rel.lstrip('/')
            archive.parent.mkdir(parents=True)
            index = root / 'changelog/index.html'
            index.write_text(f'<template data-archive="{rel}"></template>')
            with self.assertRaisesRegex(ValueError, 'Missing inventory input'):
                links.collect(dist=root)
            data = {'anchor': '100---2025-01-09', 'html': '<article id="a"><a href="../blog/">Blog</a><a href="https://example.org/post">Post</a></article>'}
            archive.write_text(json.dumps(data))
            refs, count = links.collect(dist=root)
            self.assertEqual(count, 1)
            for key in ('https://example.org/post', links.SITE + '/blog/'):
                self.assertEqual(refs[key], {links.SITE + '/changelog/#100---2025-01-09'})
            archive.write_text(json.dumps(dict(data, anchor='200')))
            with self.assertRaisesRegex(ValueError, 'Invalid changelog archive entry'):
                links.collect(dist=root)
            index.write_text('<template data-archive="https://example.org/test"></template>')
            with self.assertRaisesRegex(ValueError, 'Invalid changelog archive path'):
                links.collect(dist=root)

    def test_check_web_links_requests_html_but_not_for_inventory_or_api_calls(self):
        response = links.subprocess.CompletedProcess([], 0, '\n{"http_code": 200}', '')
        with patch.object(links.subprocess, 'run', return_value=response) as curl, \
             patch.object(links.time, 'sleep'), patch.dict(links._next_request, clear=True):
            page = 'https://github.com/customer-terms/general-terms'
            for method in ('GET', 'HEAD'):
                links.request(page, method=method)
                self.assertIn('Accept: text/html, application/xhtml+xml;q=0.9, */*;q=0.8',
                              curl.call_args.args[0])
            for url in ('https://api.github.com/repos/example/project/git/trees/main',
                        'https://cc.bruniaux.com/api/questions.json'):
                links.request(url, body=True)
                self.assertFalse(any(arg.startswith('Accept: text/html') for arg in curl.call_args.args[0]))

    def test_head_rate_limit_does_not_trigger_an_immediate_second_request(self):
        limited = {'classification': 'unverified', 'status': 429}
        with patch.object(links, 'request', return_value=(limited, '')) as request:
            self.assertEqual(links.check_http('https://example.org/'), limited)
            request.assert_called_once_with('https://example.org/', method='HEAD')

    def test_head_not_found_still_requires_get(self):
        head = {'classification': 'broken', 'status': 404}
        page = {'classification': 'http-ok', 'status': 200}
        with patch.object(links, 'request', side_effect=[(head, ''), (page, '')]) as request:
            self.assertEqual(links.check_http('https://example.org/'), page)
            self.assertEqual(request.call_count, 2)

    def test_complete_git_tree_resolves_exact_revision_paths(self):
        url = 'https://github.com/example/project/blob/a5fc031677bea0eb109123273bfe5095a5b6745b/docs/README.md'
        repo, path, raw, ref = links.github_path(url)
        self.assertEqual((repo, path, raw, ref),
                         ('example/project', 'docs/README.md', False,
                          'a5fc031677bea0eb109123273bfe5095a5b6745b'))
        tree = {'docs/README.md': 'blob', 'docs': 'tree'}
        self.assertEqual(links.check_github_tree(url, tree)['classification'], 'github-tree-ok')
        missing = url.replace('README.md', 'MISSING.md')
        self.assertEqual(links.check_github_tree(missing, tree)['classification'], 'broken')
        directory = url.replace('/blob/', '/tree/').replace('/README.md', '')
        self.assertEqual(links.check_github_tree(directory, tree)['classification'], 'github-tree-ok')
        blob_directory = url.replace('/README.md', '')
        self.assertEqual(links.check_github_tree(blob_directory, tree)['classification'], 'github-tree-ok')
        self.assertIsNone(links.check_github_tree(url, None))

    def test_raw_github_path_requires_a_blob_at_exact_revision(self):
        url = 'https://raw.githubusercontent.com/example/project/master/docs/README.md'
        self.assertEqual(links.github_path(url),
                         ('example/project', 'docs/README.md', True, 'master'))
        self.assertEqual(links.check_github_tree(url, {'docs/README.md': 'tree'})['classification'], 'broken')

    def test_denied_and_throttled_requests_are_not_valid_or_broken(self):
        for status in (0, 202, 403, 405, 429, 500, 999):
            self.assertEqual(links.classify(status), 'unverified')
        self.assertEqual(links.classify(404), 'broken')
        self.assertEqual(links.classify(410), 'broken')
        self.assertEqual(links.classify(200), 'http-ok')
        self.assertEqual(links.classify(200, True), 'unverified')

    def test_bot_block_redirect_is_not_reported_as_broken(self):
        blocked = 'https://www.fda.gov/apology_objects/abuse-detection-apology.html'
        source = 'https://www.fda.gov/guidance'
        self.assertEqual(links.classify(404, effective_url=blocked, url=source), 'unverified')
        self.assertEqual(links.classify(410, effective_url=blocked, url=source), 'broken')
        self.assertIsNone(links.restriction_reason(source, 410, blocked, {}))
        self.assertEqual(links.classify(404, effective_url=blocked, url='https://example.org/missing'), 'broken')
        self.assertEqual(links.classify(404, effective_url='https://example.org' + links.FDA_BLOCK_PATH,
                                       url=source), 'broken')
        self.assertEqual(links.classify(404, effective_url='https://www.fda.gov/missing'), 'broken')

    def test_external_access_warnings_are_not_valid_links_and_internal_failures_stay_blocking(self):
        for status in (401, 403, 429, 999):
            for url, expected in [('https://example.org/page', 'access-limited'),
                                  (links.SITE + '/page/', 'unverified'),
                                  ('https://CC.BRUNIAUX.COM:443/page/', 'unverified'),
                                  ('https://cc.bruniaux.com.:8443/page/', 'unverified')]:
                record = {'url': url, 'status': status, 'classification': links.classify(status),
                          'access_restriction': links.restriction_reason(url, status, url, {})}
                self.assertEqual(links.apply_access_policy(record)['classification'], expected)

    def test_challenge_headers_are_checked_on_the_final_response_only(self):
        headers = links.final_headers('HTTP/1.1 302 Found\r\nx-amzn-waf-action: challenge\r\n\r\n'
                                     'HTTP/2 200\r\nContent-Type: text/html\r\n\r\n')
        self.assertIsNone(links.restriction_reason('https://example.org', 200, 'https://example.org', headers))
        for status in (200, 202, 503):
            reason = links.restriction_reason('https://example.org', status, 'https://example.org',
                                              {'x-amzn-waf-action': 'challenge'})
            self.assertEqual(reason, 'AWS WAF challenge')
        self.assertIsNone(links.restriction_reason('https://example.org', 202, 'https://example.org', {}))

    def test_not_found_and_gone_win_over_challenge_headers_or_markup(self):
        for status in (404, 410):
            reason = links.restriction_reason('https://example.org/missing', status,
                                              'https://example.org/missing',
                                              {'cf-mitigated': 'challenge'}, '_cf_chl_opt')
            self.assertIsNone(reason)
            record = {'url': 'https://example.org/missing', 'status': status,
                      'classification': links.classify(status)}
            self.assertEqual(links.apply_access_policy(record)['classification'], 'broken')

    def test_siteground_challenge_is_identified_without_accepting_arbitrary_202s(self):
        url = 'https://example.org/article/'
        for content in ('<title>Robot Challenge Screen</title>',
                        '<script src="/.well-known/sgcaptcha/challenge.js"></script>',
                        '<a href="/.well-known/captcha/">Verify</a>'):
            self.assertEqual(links.restriction_reason(url, 202, url, {}, content), 'SiteGround browser challenge')
            self.assertIsNone(links.restriction_reason(url, 404, url, {}, content))
        self.assertIsNone(links.restriction_reason(url, 202, url, {}, 'JavaScript and cookies are useful.'))

    def test_target_retries_recover_or_preserve_real_errors_before_classifying_timeouts(self):
        url = 'https://example.org/page'
        timed_out = {'url': url, 'classification': 'unverified', 'status': 0,
                     'curl_exit_code': 28, 'method': 'GET'}
        head = {**timed_out, 'method': 'HEAD'}
        good = {'url': url, 'classification': 'http-ok', 'status': 200, 'method': 'GET'}
        missing = {**good, 'classification': 'broken', 'status': 404}
        dns = {**timed_out, 'curl_exit_code': 6}
        cases = [([head, timed_out, good], 'http-ok'),
                 ([head, timed_out, timed_out, timed_out], 'transport-limited'),
                 ([head, timed_out, missing], 'broken'),
                 ([head, dns], 'unverified')]
        for responses, expected in cases:
            with self.subTest(expected=expected), patch.object(links.time, 'sleep'), \
                 patch.object(links, 'request', side_effect=[(dict(r), '') for r in responses]):
                record = links.apply_access_policy(links.check_http(url))
                self.assertEqual(record['classification'], expected)
                if expected == 'transport-limited':
                    internal = links.apply_access_policy({**record, 'url': links.SITE + '/page/',
                                                          'classification': 'unverified'})
                    self.assertEqual(internal['classification'], 'unverified')

    def test_successful_status_with_challenge_header_is_not_a_verified_page(self):
        def fake_curl(args, **kwargs):
            Path(args[args.index('--dump-header') + 1]).write_text(
                'HTTP/2 200\r\ncf-mitigated: challenge\r\n\r\n')
            return links.subprocess.CompletedProcess([], 0, '\n{"http_code":200}', '')
        with patch.object(links.subprocess, 'run', side_effect=fake_curl), patch.object(links.time, 'sleep'):
            record, _ = links.request('https://example.org/page', method='HEAD')
        self.assertEqual(record['classification'], 'unverified')
        self.assertEqual(links.apply_access_policy(record)['classification'], 'access-limited')

    def test_http2_failure_gets_one_http1_retry_with_its_attempts_preserved(self):
        failed = {'classification': 'unverified', 'status': 0, 'curl_exit_code': 92}
        page = {'classification': 'http-ok', 'status': 200, 'curl_exit_code': 0}
        with patch.object(links, 'request', side_effect=[(failed, ''), (failed, ''), (dict(page), '')]) as request:
            record = links.check_http('https://example.org/')
        self.assertEqual(record['classification'], 'http-ok')
        self.assertEqual(len(record['attempts']), 3)
        request.assert_called_with('https://example.org/', http1=True)

    def test_prior_access_restriction_cannot_exempt_a_later_real_get_404(self):
        head = {'classification': 'unverified', 'status': 403, 'access_restriction': 'HTTP access denied'}
        missing = {'url': 'https://example.org/missing', 'classification': 'broken', 'status': 404}
        with patch.object(links, 'request', side_effect=[(head, ''), (missing, '')]):
            record = links.apply_access_policy(links.check_http('https://example.org/missing'))
        self.assertEqual(record['classification'], 'broken')
        self.assertEqual(len(record['attempts']), 2)

    def test_only_a_bounded_external_protocol_retry_can_warn_on_transport_errors(self):
        candidate = {'url': 'https://example.org/page', 'status': 0, 'classification': 'unverified',
                     'curl_exit_code': 28, 'http_fallback': 'HTTP/1.1',
                     'attempts': [{'curl_exit_code': 92, 'status': 0}]}
        self.assertEqual(links.apply_access_policy(candidate)['classification'], 'transport-limited')
        for overrides in ({'url': links.SITE + '/page/'}, {'curl_exit_code': 6},
                          {'attempts': []}, {'http_fallback': None},
                          {'status': 503}, {'status': 404, 'classification': 'broken'}):
            record = links.apply_access_policy({**candidate, **overrides})
            self.assertNotEqual(record['classification'], 'transport-limited')
        report = {'inventory_complete': True, 'counts': {'transport-limited': 1}}
        self.assertEqual(links.report_exit_code(report), 0)
        self.assertEqual(links.report_exit_code(report, strict=True), 2)

    def test_gate_warns_on_external_restrictions_but_fails_on_broken_unexplained_or_internal_errors(self):
        external = 'https://example.org/page'
        cases = [
            (external, 403, 'HTTP access denied', False, 0),
            (external, 403, 'HTTP access denied', True, 2),
            (external, 202, None, False, 2),
            (external, 500, None, False, 2),
            (external, 0, None, False, 2),
            (external, 404, None, False, 1),
            (external, 410, None, False, 1),
            (links.SITE + '/page/', 403, 'HTTP access denied', False, 2),
        ]
        for url, status, restriction, strict, expected in cases:
            with self.subTest(url=url, status=status, strict=strict), tempfile.TemporaryDirectory() as temporary:
                path = Path(temporary) / 'report'
                record = {'url': url, 'status': status, 'classification': links.classify(status),
                          **({'access_restriction': restriction} if restriction else {})}
                with patch.object(links, 'collect', return_value=({url: {'https://cc.bruniaux.com/'}}, 1)), \
                     patch.object(links, 'check_http', return_value=record):
                    code = links.main(['--external', '--report', str(path)] + (['--strict'] if strict else []))
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(code, expected)
                self.assertEqual(report['exit_code'], expected)
                if expected == 0:
                    self.assertEqual(report['result'], 'passed-with-warnings')
                    self.assertNotIn('http-ok', report['counts'])
                    self.assertIn('External access warnings', path.with_suffix('.md').read_text())

    def test_missing_inventory_input_still_writes_a_failed_report(self):
        with tempfile.TemporaryDirectory() as temporary:
            path = Path(temporary) / 'report'
            with patch.object(links, 'collect', side_effect=ValueError('Missing inventory dataset')):
                self.assertEqual(links.main(['--report', str(path)]), 2)
            report = json.loads(path.with_suffix('.json').read_text())
            self.assertFalse(report['inventory_complete'])
            self.assertEqual(report['result'], 'failed')

    def test_inventory_retry_is_bounded_and_respects_retry_after(self):
        failed = {'classification': 'unverified', 'status': 503}
        good = {'classification': 'http-ok', 'status': 200}
        log = []
        with patch.object(links, 'request', side_effect=[(failed, ''), (failed, ''), (good, 'page')]), \
             patch.object(links.time, 'sleep') as sleep:
            record, content = links.request_inventory('https://example.org/', log)
        self.assertEqual((record['status'], content), (200, 'page'))
        self.assertEqual([x['status'] for x in log[0]['attempts']], [503, 503, 200])
        self.assertEqual([call.args[0] for call in sleep.call_args_list], [1, 3])
        for response in ({'classification': 'broken', 'status': 404},
                         {**failed, 'retry_after': '60'}):
            with patch.object(links, 'request', return_value=(response, '')) as request, \
                 patch.object(links.time, 'sleep') as sleep:
                links.request_inventory('https://example.org/', [])
                self.assertEqual(request.call_count, 1)
                sleep.assert_not_called()

    def test_unreadable_linked_internal_page_cannot_be_silently_skipped(self):
        def fake_request(url, **kwargs):
            if url.endswith('/sitemap-index.xml'):
                return {'classification': 'http-ok', 'status': 200}, f'<urlset><url><loc>{links.SITE}/</loc></url></urlset>'
            if url == links.SITE + '/':
                return {'classification': 'http-ok', 'status': 200}, '<a href="/nested/">Nested</a>'
            return {'classification': 'unverified', 'status': 503}, ''
        retries = []
        with patch.object(links, 'request', side_effect=fake_request), patch.object(links.time, 'sleep'):
            with self.assertRaisesRegex(ValueError, 'Cannot inventory linked page'):
                links.collect(inventory_retries=retries)
        self.assertEqual(len(retries[0]['attempts']), 3)

    def test_real_http_cli_preserves_404_failures_and_incomplete_inventory_with_access_warnings(self):
        class Fixture(BaseHTTPRequestHandler):
            links = ['/restricted', '/gone']
            missing_dataset = False
            sitemap_failures = 0

            def do_GET(self):
                status, content = 200, ''
                if self.path == '/sitemap-index.xml':
                    content = f'<urlset><url><loc>http://127.0.0.1:{self.server.server_port}/</loc></url></urlset>'
                    if type(self).sitemap_failures:
                        type(self).sitemap_failures -= 1
                        status = 503
                elif self.path == '/':
                    content = ''.join(f'<a href="http://localhost:{self.server.server_port}{path}">Link</a>'
                                      for path in self.links)
                elif self.path in links.DATASETS:
                    status = 404 if self.missing_dataset else 200
                    content = '{"urls":[]}'
                elif self.path == '/restricted':
                    status = 403
                elif self.path == '/challenge':
                    status = 202
                else:
                    status = 404
                self.send_response(status)
                if self.path == '/challenge':
                    self.send_header('x-amzn-waf-action', 'challenge')
                self.send_header('Content-Length', str(len(content.encode())))
                self.end_headers()
                if self.command != 'HEAD':
                    self.wfile.write(content.encode())

            do_HEAD = do_GET

            def log_message(self, *args):
                pass

        server = ThreadingHTTPServer(('127.0.0.1', 0), Fixture)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with tempfile.TemporaryDirectory() as temporary:
                path = Path(temporary) / 'report'
                command = [sys.executable, str(Path(links.__file__)), '--external',
                           '--site', f'http://127.0.0.1:{server.server_port}', '--report', str(path)]
                first = links.subprocess.run(command, capture_output=True, text=True, timeout=30)
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(first.returncode, 1, first.stderr)
                self.assertEqual(report['counts'].get('broken'), 1)
                self.assertEqual(report['counts'].get('access-limited'), 1)
                Fixture.links = ['/restricted', '/challenge']
                second = links.subprocess.run(command, capture_output=True, text=True, timeout=30)
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(second.returncode, 0, second.stderr)
                self.assertEqual(report['result'], 'passed-with-warnings')
                self.assertEqual(report['counts'].get('access-limited'), 2)
                Fixture.missing_dataset = True
                third = links.subprocess.run(command, capture_output=True, text=True, timeout=30)
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(third.returncode, 2, third.stderr)
                self.assertFalse(report['inventory_complete'])
                Fixture.missing_dataset = False
                Fixture.sitemap_failures = 2
                recovered = links.subprocess.run(command, capture_output=True, text=True, timeout=30)
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(recovered.returncode, 0, recovered.stderr)
                self.assertEqual([x['status'] for x in report['inventory_retries'][0]['attempts']], [503, 503, 200])
                Fixture.sitemap_failures = 10
                persistent = links.subprocess.run(command, capture_output=True, text=True, timeout=30)
                report = json.loads(path.with_suffix('.json').read_text())
                self.assertEqual(persistent.returncode, 2, persistent.stderr)
                self.assertFalse(report['inventory_complete'])
                self.assertEqual([x['status'] for x in report['inventory_retries'][0]['attempts']], [503, 503, 503])
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

    def test_svg_diagram_and_javascript_links_are_collected(self):
        page = links.Page()
        page.feed('<a href="/guide/"></a><a xlink:href="/diagram/"></a><g data-guide-url="/source/"></g><script>const x={href:"/workflows/"}</script>')
        self.assertEqual(page.links, ['/guide/', '/diagram/', '/source/'])
        self.assertEqual(links.js_links(''.join(page.inline)), ['/workflows/'])

    def test_exact_paths_reject_wrong_case_and_raw_directories(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            folder = root / 'examples/skills/token-audit'
            folder.mkdir(parents=True)
            (folder / 'skill.md').write_text('test')
            roots = {links.GUIDE: root}
            base = f'https://raw.githubusercontent.com/{links.GUIDE}/main/examples/skills/'
            for path in ('token-audit/SKILL.md', 'token-audit/'):
                self.assertEqual(links.check_local(base + path, root, roots)['classification'], 'broken')
            self.assertEqual(links.check_local(base + 'token-audit/skill.md', root, roots)['classification'], 'local-ok')

    def test_quiz_source_paths_and_search_urls_are_checked(self):
        targets = list(links.dataset_links({'questions': [{'source_file': 'questions/01.md', 'doc_url': '/guide/'}], 'urls': ['/examples/']}))
        self.assertIn(f'https://github.com/{links.LANDING}/blob/main/questions/01.md', targets)
        self.assertIn('/guide/', targets)
        self.assertIn('/examples/', targets)

    def test_inventory_covers_nested_html_scripts_and_datasets(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            (root / 'nested').mkdir()
            (root / 'api').mkdir()
            (root / 'index.html').write_text('<a href="/nested/">Nested</a>')
            (root / 'nested/index.html').write_text('<script src="/quiz.js"></script><a href="/missing/">Broken</a>')
            (root / 'quiz.js').write_text('const cta={href:"/workflows/"}')
            for path in links.DATASETS:
                (root / path.lstrip('/')).write_text(json.dumps({'urls': ['/dynamic/']}))
            refs, documents = links.collect(root)
            self.assertEqual(documents, 2)
            self.assertIn(links.SITE + '/missing/', refs)
            self.assertIn(links.SITE + '/workflows/', refs)
            self.assertIn(links.SITE + '/dynamic/', refs)
            self.assertEqual(links.check_local(links.SITE + '/missing/', root, {})['classification'], 'broken')
            (root / 'api/link-targets.json').unlink()
            with self.assertRaisesRegex(ValueError, 'Missing inventory input'):
                links.collect(root)


if __name__ == '__main__':
    unittest.main()
