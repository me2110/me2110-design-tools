# Project file format

Projects save as JSON (`schema: "me2110-design"`, `version: 1`) through **Save file**, and autosave to `localStorage` under `me2110-hoq-v1`. Other keys: `me2110-theme` (light or dark), `me2110-sidepos` (panel position), `me2110-hdrh` (HoQ header height). See [`samples/finals_pizza_drone.json`](../samples/finals_pizza_drone.json) for a complete example.

| Key | Contents |
|---|---|
| `meta` | `title`, `team`, `section`, `furthest` (guide progress), `updated` |
| `problem` | `statement` |
| `strategy` | `statement` (design strategy) |
| `stakeholders[]` | `id`, `name`, `cares` (what they care about), `importance` 1 to 4, `influence` 1 to 4 |
| `crs[]` | Customer requirements: `id`, `text`, `weight` 1 to 10, `rationale`, `source`, `stakeholders[]` (ids), `color` (identity color) |
| `ers[]` | Engineering requirements: `id`, `name`, `unit`, `target`, `basis` (Calculation, Test, Benchmark, Estimate), `source`, `direction` (max, target, min), `dw` (D or W), `subsystem`, `validation`, `responsible`, `specText`, `rationale`, `updated` |
| `rel` | Relationship matrix: `"crId\|erId": 9, 3, or 1` |
| `roof` | Correlations: `"erIdA\|erIdB": "+" or "-"` |
| `snapshots[]` | Saved versions of the HoQ |
| `ft` | Function tree: `nodes[]` in display order, each with `id`, `parent` (null for the primary function), `verb`, `noun`, `ctx`, `lib` (library entry id), `dof` (free DOF keys `tx ty tz rx ry rz`, or null when the function moves nothing), `dofSet` (edited by hand), `tags[]` (CR and ER ids), `q[]` (qualities), `risk` (low or high), `cots` (off the shelf), `deps[]` (ids of functions this one depends on), `note` |
| `mc` | Morph chart: `roll[]` (sub-functions used as one row), `rows` (`"functionId": [{id, label, pr, icon, mech, img, credit, note}]`), `concepts[]` (`id`, `name`, `pick`: `"functionId": "optionId"`) |
| `cmp` | Benchmarking and evaluation, described below |
| `ext` | Reserved for later tools |
| `spec` | `format` (me2110 or capstone), `issued`, `forName`, `groups[]` (order), `hide` (minimized ME2110 columns), `rows[]` (added rows: `id`, `group`, `text`, `dw`, `responsible`, `source`, `rationale`, `validation`, `updated`, `cr`) |

## `cmp`

A candidate is an existing product or a concept, by id. A row is a customer requirement or an added criterion.

| Key | Contents |
|---|---|
| `products[]` | `id`, `name`, `source`, `note`. Up to 5. |
| `rate` | `"rowId\|candidateId": {v, why}`. `v` is 0 to 4 or null, `why` is the reason. Shared by the HoQ and the matrices. |
| `sign` | `"datumId\|rowId\|conceptId": "+", "S", or "-"` |
| `meas` | `"erId\|productId": {v, source}` (measured value, in the unit of the target) |
| `cite` | `"erId": "productId"` (the product behind a Benchmark target) |
| `gate` | `"specId\|conceptId": "yes", "no", or "unknown"` |
| `matrix` | `datum`, `hidden[]` (concepts and criteria left out), `extra[]` (added criteria: `id`, `text`), `decision` |
| `rated` | `"conceptId": {functionId: optionId}` (the concept as it was when first rated) |

Entries that point to something deleted are dropped on load, unless a snapshot still holds the requirement. Restoring a snapshot that has no `ft`, `mc`, or `cmp` keeps the current one.

Older files load unchanged. Unknown top-level keys are kept. `mitigation` maps to `validation`, and the older stakeholder interest and High/Medium/Low ratings map to the 1 to 4 scale.
