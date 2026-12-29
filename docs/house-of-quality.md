# House of Quality

The HoQ is the editable document. There is no step-by-step form. A guided build walks students through the canonical order but locks nothing, so customer and engineering requirements stay editable at any time.

## Principles

- Terms are "customer requirement" and "engineering requirement" everywhere. What, why, how, and how much are framing only.
- Weighted priority (canonical step 6) and a Priority rank row appear inside the HoQ only. The design strategy, Insights, figures, report scaffold, and spec sheet use ranks and relative language, never priority scores or percentages.
- The team owns the strategy. The HoQ organizes evidence, and the team makes the decision. Coaching and the sample statement use that voice ("The team will design first for …").
- Stakeholder importance and influence are used for advice and traceability only. They never enter the priority calculation.
- Competition rules are a valid source. Overuse is flagged (see [lint-rules.md](lint-rules.md), section 7).

## Layout

- **Title block:** project, team, and section fields, the problem statement, and the stakeholder importance and influence chart. The chart is a four-quadrant scatter with Importance on the horizontal axis and Influence on the vertical axis, rated 1 to 4 and split between 2 and 3. Stakeholders appear as numbered markers with a key, and flagged stakeholders show hollow. Selecting a stakeholder opens an editor over the key.
- **House:** full width. Weights and customer requirement text are edited in place. The engineering requirement header height can be dragged, and exported figures inherit it.
- **Existing products:** benchmarking on the right side and measured values under the targets. See [evaluation-matrices.md](evaluation-matrices.md).
- **Details panel:** a floating panel that can be dragged with a pointer, touch, or the arrow keys on its grip. It opens when a customer requirement or engineering requirement is clicked or focused, and it holds the fields, the priority breakdown, and the flags. Relationships and roof correlations are set in the matrix, not the panel.
- **Value menus:** clicking a relationship cell, roof diamond, or direction cell opens compact choices above the cell. While a menu is open, only that row and column are tinted.
- **Tracing:** selecting a requirement tints its links in blue and its customer requirement colors. Unrelated cells stay white with slightly muted text, and there is no gray fill.
- **Keyboard:** the matrix is one tab stop moved with the arrow keys. Enter opens the menu, 9, 3, 1, or 0 sets a cell directly, and Delete clears it.

## Guided build (11 cards)

1. Start with the problem
2. Customer requirements
3. Weights
4. Engineering requirements
5. Targets
6. Existing products
7. Relationships
8. Review each row (**Highlight next row**). Coaches the constellation principle: the heaviest needs are measured by two or more independent engineering requirements that together predict validation.
9. Review each column (**Highlight next column**)
10. Roof and directions
11. Priorities (design strategy)

"Show me the example" swaps in the canonical backpack HoQ up to the current step, read-only.

## Tabs

- **HoQ:** the editable house.
- **Insights:** evidence lines, risk factors, stakeholder coverage, and trade-offs.
- **Figures and export:** relationship matrix for print, full HoQ, "Sources of the design focus" (Sankey), trade-off tug-of-war, targets and priorities, existing products compared, report scaffold, CSV, and print pages. Exports are monochrome and legible. The Sankey keeps its original palette.

## Visual design

- Minimal, formal quality-form look: Roboto regular and medium, hairline rules, small-capital field labels, generous white space.
- Color is used only for traceability or status: customer requirement identity colors, roof conflict pink and synergy teal, pink for fixes, and amber for checks.
- Light mode is the default. The sun and moon button switches to dark mode, which covers the title block, HoQ, panels, and spec sheet. Exports, the print preview, and figure previews stay light.

## Accessibility

The target is WCAG 2.1 AA (ADA Title II). axe-core reports zero violations in light and dark across every view. A transient hit on the toast mid-fade is ignored. A manual screen reader pass is still needed.
