"""Run every browser test and report pass or fail.
A test fails when it raises, or when it prints a nonempty ERR list or axe violation list.
Tests run in parallel. Set TEST_JOBS to change how many run at once.
Pass test names to run only those, for example: python3 run_all.py v1ev.py"""
import subprocess, sys, pathlib, re, os
from concurrent.futures import ThreadPoolExecutor
here = pathlib.Path(__file__).resolve().parent


def run(t):
    r = subprocess.run([sys.executable, str(t)], capture_output=True, text=True, cwd=here)
    out = r.stdout + r.stderr
    fails = [l for l in out.splitlines() if re.search(r'(ERR|axe[^\[]*)\s*\[.+\]', l) and not re.search(r'\[\s*\]\s*$', l)]
    ok = r.returncode == 0 and 'Traceback' not in out and not fails
    return t.name, ok, '' if ok else '\n'.join(fails or out.splitlines()[-15:])


tests = sorted(here.glob('v1*.py'))
if sys.argv[1:]:
    tests = [t for t in tests if t.name in sys.argv[1:]]
with ThreadPoolExecutor(int(os.environ.get('TEST_JOBS', os.cpu_count() or 2))) as ex:
    results = list(ex.map(run, tests))
for name, ok, detail in results:
    print(('PASS ' if ok else 'FAIL ') + name)
    if detail:
        print(detail)
sys.exit(0 if results and all(ok for _, ok, _ in results) else 1)
