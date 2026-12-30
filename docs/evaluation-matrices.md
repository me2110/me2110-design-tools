# Benchmarking and Evaluation Matrices

Both ask how well a candidate meets a customer requirement. In the House of Quality (HoQ) the candidate is an existing product. In the evaluation matrices it is one of the team's concepts. They share one set of ratings, so nothing is entered twice. Checks are defined in [lint-rules.md](lint-rules.md), section 20.

## Principles

- **Enter once.** Criteria and weights live in the HoQ, concepts in the morph chart, products in the HoQ, and Demands in the specification sheet. The matrices link to them.
- **Ratings never change the weighted priority.** There is no improvement index or sales point.
- **Totals stay inside the matrix.** Insights, the text version, and the other tools give the order and the reasons. The exported matrix itself keeps its totals row.
- **The team decides.** The tool never names a winner.

## Rating scale

Five levels, stored as 0 to 4. The HoQ shows 1 to 5, the usual benchmarking scale. The matrices show 0 to 4, the scale on the Canvas page.

| Stored | HoQ | Matrix | Label |
|---|---|---|---|
| 0 | 1 | 0 | Does not meet it |
| 1 | 2 | 1 | Meets it poorly |
| 2 | 3 | 2 | Meets it partly |
| 3 | 4 | 3 | Meets it well |
| 4 | 5 | 4 | Meets it fully |

## Benchmarking in the HoQ

- **Right side:** up to five existing products as columns, rated against each customer requirement. The section collapses. Selecting a product heading opens its name, source, and note.
- **Bottom:** measured values for each product under the engineering requirements, in the unit of the target.
- **Target basis:** choosing Benchmark offers the products. The specification sheet then shows the product, its measured value, and its source. One button copies the measured value into the target.
- **Insights:** for customer requirements weighted 7 or more with at least two rated products, needs that no product meets better than 2 of 5, and needs that a product already meets at 4 or 5.
- **Figure:** "Existing products compared" is a monochrome profile chart. The house figure and print pages are unchanged.

## Evaluation matrices

| Level | The team enters | The tool fills in |
|---|---|---|
| 1 Compare | Datum, then +, S, or − | Criteria, concepts, Σ+, ΣS, Σ− |
| 2 Rate | 0 to 4 where level 1 is + or − | Datum ratings from the HoQ. Each S takes the datum's rating. |
| 3 Weigh | Nothing | Weight × rating and totals |

- **Datum:** an existing product or a concept. Comparisons are stored per datum, so switching back restores them. Following the Canvas page, the datum counts one S per criterion.
- **Criterion panel:** one criterion at a time across every concept. It shows the engineering requirements with strong relationships, their targets, the measured values of the products, and the options each concept uses for functions tagged with that need.
- **What stronger concepts use:** appears under a weak rating and links to the matching morph chart row.
- **Added criteria:** allowed at level 1 only. A criterion that deserves a weight belongs in the HoQ.
- **Feasibility:** each Demand is marked Meets, Does not meet, or Not yet known. It is not scored.
- **Decision:** written by the team.
- **Export:** print-ready matrix, copy as table, and CSV for the level on screen, plus a text version.

## Keyboard

Every grid is one tab stop. Arrow keys move, Enter opens a menu, and Delete clears. Direct entry: 1 to 5 in the HoQ, 0 to 4 for ratings, `+` `S` `-` for comparisons, and `Y` `N` `U` for feasibility.

## Source

`src/evaluation/ev.js` and `ev.css`. Run `python3 src/build.py` after an edit.

References for the benchmarking layout: [ASQ, What is a House of Quality?](https://asq.org/quality-resources/house-of-quality) and Griffin and Hauser, "The Voice of the Customer" ([MIT Sloan Working Paper 3449-92](https://dspace.mit.edu/bitstream/handle/1721.1/2425/SWP-3449-27000178.pdf)).
