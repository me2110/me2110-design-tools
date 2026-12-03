"""Run every browser test and report pass or fail.
A test fails when it raises, or when it prints a nonempty ERR list or axe violation list."""
import subprocess, sys, pathlib, re
here = pathlib.Path(__file__).resolve().parent
bad = 0
for t in sorted(here.glob('v1*.py')):
    r = subprocess.run([sys.executable, str(t)], capture_output=True, text=True, cwd=here)
    out = r.stdout + r.stderr
    fails = [l for l in out.splitlines() if re.search(r'(ERR|axe[^\[]*)\s*\[.+\]', l) and not re.search(r'\[\s*\]\s*$', l)]
    ok = r.returncode == 0 and 'Traceback' not in out and not fails
    bad += not ok
    print(('PASS ' if ok else 'FAIL ') + t.name)
    if not ok:
        print('\n'.join(fails or out.splitlines()[-15:]))
sys.exit(1 if bad else 0)
