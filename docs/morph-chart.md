# Morph Chart

The fourth tool in the suite. It follows the Canvas page "Design Tool: Morphological Chart" and shares the project file with the other tools. Checks are defined in [lint-rules.md](lint-rules.md), section 19.

## Rows

- Rows come from the function tree: the lowest function in each branch. They are linked, not copied. To change a row, change the tree.
- A sub-function can serve as one row in place of its tasks, branch by branch.
- Prototype first and COTS markers carry over from the tree.

## Options

- Each option has a label, a working principle, a picture, and a note. The picture is a generic icon, a mechanism thumbnail, or an added image scaled to 160 px with a credit.
- The Ideas panel prompts by working principle: mechanical, electrical and magnetic, fluid and pneumatic, thermal, chemical, light and radiation, software and logic, biological and natural, and human and procedure.
- The library holds common embodiments tagged with verbs, a working principle, and an icon. Research prompts cover what the library does not.
- The Noun Project opens in a new tab as a search. There is no API connection, because a single-file tool cannot hide the key the API needs.

## Concepts

- A concept is one option from every row. Up to six, lettered A to F, set with the buttons under each option.
- Concepts carry forward to the [evaluation matrices](evaluation-matrices.md).

## Export

Print-ready monochrome chart with pictures, concept letters, concept table, and credits. Also copy as table, CSV, and a text version.

## Source

`src/morph-chart/mc.js` and `mc.css`. Run `python3 src/build.py` after an edit.
