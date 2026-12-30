# ME2110 Design Tools

Browser-based design tools for Georgia Tech ME2110 (Creative Decisions and Design), built to match the course's Canvas design-tool pages. The app is a single HTML file with no server and no AI. All coaching is rule-based. The Function Tree's 3D illustrations load Three.js from cdnjs on first use. Everything else works offline.

| Tool | Status |
|---|---|
| House of Quality (HoQ) | Active |
| Specification Sheet (ME2110 and Capstone formats) | Active |
| Function Tree | Active |
| Morph Chart | Active |
| Evaluation Matrices, with benchmarking in the HoQ | Active |

## Use it

1. Open `index.html` in a current browser, or serve the repository with GitHub Pages.
2. Select **Sample** to load the worked pizza drone project, or **New** to start blank.
3. Select **Guided build** in the HoQ or **Guided walkthrough** in the other tools for step-by-step coaching.
4. Select **Save file** to download the project as JSON. **Open file** loads it again. Work also autosaves in the browser.

## Repository layout

| Path | Contents |
|---|---|
| `index.html` | The complete app (HTML, CSS, and JavaScript in one file) |
| `docs/lint-rules.md` | Every check and lint rule, with triggers and severity |
| `docs/house-of-quality.md` | HoQ behavior, layout, guide, and design principles |
| `docs/specification-sheet.md` | Spec sheet formats, data flow with the HoQ, and exports |
| `docs/function-tree.md` | Function tree, verb library, DOF illustrations, traceability |
| `docs/morph-chart.md` | Rows, options, concepts, and export |
| `docs/evaluation-matrices.md` | Benchmarking, the three matrix levels, and the shared rating scale |
| `src/` | Function Tree, Morph Chart, and Evaluation source. `python3 src/build.py` copies it into `index.html` |
| `docs/data-model.md` | Project JSON format |
| `samples/finals_pizza_drone.json` | Complete sample project |
| `tests/` | Browser tests (Playwright and axe-core) |

## Course conventions built into the tools

- Uses the canonical terms "customer requirement" and "engineering requirement".
- Weighted priority is the only ranking of engineering requirements. Priority numbers stay inside the HoQ, and every other view uses rank. The level 3 evaluation matrix shows customer requirement weights, and its totals stay inside the matrix.
- Stakeholder importance and influence inform advice and traceability only, never the priority math.
- Competition rules are a valid source. Overuse is flagged.
- Engineering requirements form a constellation: independent parameters that each pass verification and together predict validation. Quality words (smooth, quiet, safe) are coached toward that.
- The function tree stays solution neutral. Mechanisms appear only as examples of a motion, never as the function.
- Exports are monochrome and print legibly.
- Accessibility target is WCAG 2.1 AA (ADA Title II), in light and dark mode.

## Run the tests

```
cd tests
npm install
pip install playwright
python run_all.py            # every test, in parallel
python run_all.py v1ev.py    # one test
```

The tests use Chrome or Chromium. Set `CHROME_PATH` if neither is on the path. Screenshots go to `tests/out/`.

## License

MIT. See `LICENSE`.
