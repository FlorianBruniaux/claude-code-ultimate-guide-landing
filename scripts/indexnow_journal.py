"""Restore the last production intent, including failed runs and reruns.

Never roll past a missing receipt to an older checkpoint. The deployment's
overall conclusion is unrelated (for example an external link check can fail).
"""
import json
import os
import re
import subprocess

REPO = 'FlorianBruniaux/claude-code-ultimate-guide-landing'
WORKFLOW = '.github/workflows/deploy.yml'
EVENTS = ('push', 'schedule', 'workflow_dispatch')
NAME = re.compile(r'indexnow-(intent|ledger)-v1-([0-9]+)-([0-9]+)')


def api(path):
    return json.loads(subprocess.check_output(['gh', 'api', f'repos/{REPO}/actions/{path}']))


def previous(bootstrap, get=api):
    artifacts = get('artifacts?per_page=100')['artifacts']
    groups = {}
    for item in artifacts:
        match = NAME.fullmatch(item['name'])
        run = item.get('workflow_run')
        if not match or not run or run['head_branch'] != 'main':
            continue
        kind, run_id, attempt = match.groups()
        if int(run_id) != run['id'] or run['repository_id'] != run['head_repository_id']:
            continue
        groups.setdefault((run_id, attempt), {})[kind] = item
    if not groups:
        if bootstrap:
            return None
        raise ValueError('Missing live journal. Manual reconciliation required.')
    # The production job is serialized. Use creation time, not deployment SHA:
    # scheduled builds from identical commits can change content.
    def last_created(group):
        return max(item['created_at'] for item in groups[group].values())
    newest = max(groups, key=last_created)
    if sum(last_created(k) == last_created(newest) for k in groups) > 1:
        raise ValueError('Ambiguous checkpoint order')
    pair = groups[newest]
    if set(pair) != {'intent', 'ledger'} or any(a['expired'] for a in pair.values()):
        raise ValueError('Interrupted or expired delivery. Reconcile before sending.')
    run_id, attempt = newest
    run = get('runs/' + run_id)
    if (run['path'] != WORKFLOW or run['event'] not in EVENTS or run['head_branch'] != 'main'
            or (run.get('head_repository') or {}).get('full_name') != REPO):
        raise ValueError('Refusing an unrelated workflow artifact')
    return run_id, pair['ledger']['name']


if __name__ == '__main__':
    source = previous(os.environ['BOOTSTRAP'] == 'true')
    if source:
        run_id, artifact = source
        print(f'Restoring live journal {artifact}')
        with open(os.environ['GITHUB_OUTPUT'], 'a') as out:
            print(f'run_id={run_id}', file=out)
            print(f'artifact={artifact}', file=out)
    else:
        print('First production run. Require the exact approved inventory.')
