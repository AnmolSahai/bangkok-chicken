"""Mirror the latest successful build into a private, already-served directory."""
import argparse
import os
from pathlib import Path
import subprocess
import tempfile
import time

PROJECT = Path(__file__).resolve().parents[1]
REF = 'refs/remotes/origin/gh-pages'


def git(*args):
    return subprocess.run(
        ['git', *args], cwd=PROJECT, check=True, stdout=subprocess.PIPE,
        stderr=subprocess.PIPE, env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'},
        timeout=45,
    ).stdout


def update(target, last=None):
    # Only fetch the deployment branch. Never check out or run remote code.
    git('fetch', '--quiet', '--no-tags', '--no-write-fetch-head', 'origin',
        'refs/heads/gh-pages:' + REF)
    revision = git('rev-parse', '--verify', REF).decode().strip()
    if revision == last and target.exists():
        return last
    game = git('show', revision + ':index.html')
    if not game.strip() or b'</html>' not in game.lower():
        raise ValueError('Incomplete HTML')
    target.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as tmp:
        tmp.write(game)
    try:
        os.replace(tmp.name, target)
    finally:
        Path(tmp.name).unlink(missing_ok=True)
    print('Deployed', revision, 'to', target, flush=True)
    return revision


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('directory', type=Path, help='Dedicated private preview directory')
    cli.add_argument('--watch', action='store_true', help='Refresh once a minute')
    args = cli.parse_args()
    target = args.directory.resolve() / 'index.html'
    if not args.watch:
        update(target)
        return
    last = None
    while True:
        try:
            last = update(target, last)
        except (OSError, ValueError, subprocess.SubprocessError) as error:
            print('Keeping previous build, will retry.', type(error).__name__, flush=True)
        time.sleep(60)


if __name__ == '__main__':
    main()
