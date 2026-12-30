"""Copy the module sources into the marked blocks of index.html. Safe to rerun.

Each module lives in src/ and is pasted between BEGIN and END markers. The
integration code outside the markers is edited in index.html directly.

    python3 src/build.py            write index.html
    python3 src/build.py --check    exit 1 when index.html does not match src/
"""
import pathlib, sys

SRC = pathlib.Path(__file__).resolve().parent
PAGE = SRC.parent / 'index.html'
BLOCKS = {
    'FTCSS': ['function-tree/ft.css'],
    'MCCSS': ['morph-chart/mc.css'],
    'EVCSS': ['evaluation/ev.css'],
    'FTJS': ['function-tree/lib.js', 'function-tree/mech.js', 'function-tree/ft.js', 'function-tree/sample_ft.js'],
    'MCJS': ['morph-chart/mc.js'],
    'EVJS': ['evaluation/ev.js'],
}


def build(page):
    for tag, files in BLOCKS.items():
        begin, end = f'/* {tag}:BEGIN */', f'/* {tag}:END */'
        assert page.count(begin) == 1 and page.count(end) == 1, f'index.html needs one {tag} block'
        body = '\n'.join((SRC / f).read_text() for f in files)
        i, j = page.index(begin) + len(begin), page.index(end)
        page = page[:i] + '\n' + body.rstrip('\n') + '\n' + page[j:]
    return page


if __name__ == '__main__':
    old = PAGE.read_text()
    new = build(old)
    if '--check' in sys.argv:
        print('index.html matches src/' if new == old else 'index.html does not match src/. Run python3 src/build.py')
        sys.exit(new != old)
    PAGE.write_text(new)
    print('index.html updated' if new != old else 'index.html already current')
