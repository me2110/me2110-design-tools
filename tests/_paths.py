"""Shared paths for the browser tests. Override with environment variables."""
import os, pathlib, shutil
ROOT = pathlib.Path(__file__).resolve().parent.parent
APP = 'file://' + str(ROOT / 'index.html')
AXE = os.environ.get('AXE_PATH', str(pathlib.Path(__file__).resolve().parent / 'node_modules' / 'axe-core' / 'axe.min.js'))
OUT = os.environ.get('TEST_OUT', str(pathlib.Path(__file__).resolve().parent / 'out'))
os.makedirs(OUT, exist_ok=True)
_chrome = os.environ.get('CHROME_PATH') or shutil.which('google-chrome') or shutil.which('chromium')
LAUNCH = {'executable_path': _chrome} if _chrome else {}
THREE = os.environ.get('THREE_PATH', str(pathlib.Path(__file__).resolve().parent / 'node_modules' / 'three' / 'build' / 'three.min.js'))
