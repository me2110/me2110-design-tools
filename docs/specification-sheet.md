# Specification Sheet

The second tool in the suite. It opens from the **Specification Sheet** tab and shares one project file and data model with the HoQ, so an edit in either tool updates the other. The checks are defined in [lint-rules.md](lint-rules.md), sections 14 and 15.

## Formats

The format toggle at the top right switches at any time without losing data.

- **ME2110** (legacy format some instructors prefer, matching the Canvas "Design Tool: Specifications Sheet" page). Columns: Last updated, D/W, Requirement, Responsibility, Source, Rationale, How validated.
  - Rationale and How validated are not required, but they are recommended because they make each specification actionable. The sheet states this under its introduction.
  - Both columns can be minimized from their headers. Minimized columns shrink to a narrow strip (a dot marks rows with content) and are left out of every export.
- **Capstone** (SpecificationSheet_r4.xlsx). The header carries For, Issued, and Page. Columns: No., Date, D/W, Requirements, Responsible, Source/Rationale, How Validated.
  - How Validated must be complete with the final report.
  - Columns are not minimizable.
- **Suggested group names.** ME2110: Competition Requirements, Competition Achievement Goals, Locomotion Subsystem, Payload Subsystem. Capstone: General, Physical Characteristics, Electrical, Mechanical, Performance.

## Data flow with the HoQ

- **Automatic rows.** Every engineering requirement appears automatically, grouped by subsystem and ordered by priority rank within the group.
- **Under each statement:**
  - A chain-link icon and an **Open in HoQ** link.
  - The main customer requirement the row serves. The rest sit behind "Serves n more". The relationship matrix stays in the HoQ.
  - For a Benchmark target, the product, its measured value, and its source.
- **Shared fields:** D/W, subsystem (the spec group), source, target basis, rationale, and How validated (stored as `validation`; older files map `mitigation`).
- **Requirement statement.** It starts as the generated "name: ≤ target unit", which is acceptable as is. Students can edit it. Clearing it falls back to the generated statement.
- **Linked target.** When an edited statement contains the target, a target change in the HoQ changes the number in the statement too.
- **Target mismatch.** An edited statement that drops a number or the unit from the HoQ target turns red and raises a Fix.
- **Automatic date.** Last updated is set to today whenever an entry changes, whether the edit happens in the spec sheet or in the HoQ (name, target, unit, basis, source, D/W, subsystem, direction, How validated). Editing only the date leaves it as entered.

## Sheet features

- **Groups:**
  - Rename a group in its header, which renames the subsystem in the HoQ too.
  - Reorder groups with the arrows, and add or remove empty groups.
  - Move a row with its Group menu, which also offers the sub-functions in the function tree. Rows with no group fall into an Unassigned group.
- **Added rows.** "+ Add requirement" adds competition rules, regulations, standards, and sponsor requirements. An added row reads "Added here, not in the HoQ" and has a Serves menu for traceability.
- **Traceability.** A left color bar shows the primary customer requirement. Color, chips, and trace lines are screen only and never exported.
- **Flags.** Each row's flags sit in a full-width band beneath it. Fixes and checks show in full, and notes collapse into one line. Text edits update flags after a short pause without redrawing the sheet, so typing is never interrupted.
- **Exports:**
  - Copy table (formatted HTML for Word or Google Docs).
  - CSV with a group column.
  - **Print-ready file**, which opens a preview overlay with a download button for a letter landscape page.
- **Dark mode.** Dark mode covers the sheet. The print preview stays light.

## Guided walkthrough (10 steps)

1. Requirements imported from the HoQ (12 requirements came from the HoQ, add owner, D/W, and validation)
2. Choose the format
3. Editing requirement statements
4. Group by subsystem (function, not form)
5. Add what the HoQ does not cover
6. Demands and Wants
7. Source and rationale
8. Responsibility
9. How validated (method, trials, acceptance threshold)
10. Publish and revise

## Open questions

- Multi-page numbering for the Capstone print (currently "1 of 1").
- Whether Capstone should also allow minimized columns.
- Whether the mismatch check should accept unit conversions (a target in min and a statement in s).
