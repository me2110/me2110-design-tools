# Lint rules and checks

This document defines every rule-based check in ME2110 Design Tools. All checks are deterministic. No AI is involved. When a rule changes in `index.html`, update this document in the same commit.

## Severity levels

| Level | Code | Shown as | Meaning |
|---|---|---|---|
| Fix | `crit` | Pink tag, ⚠ flag on the row or column | The item is wrong or missing something required. Resolve it before submitting. |
| Check | `warn` | Amber tag, ⚠ flag on the row or column | The item is probably weak. Review it and either change it or be ready to defend it. |
| Note | `note` | Gray tag, collapsed into one "n notes" line | Coaching. Optional improvement or a reminder of a later step. |

Where checks appear:

- **HoQ panel** (CR or ER selected): `crFlags` / `erFlags`. Updates while typing.
- **Audit panel** (HoQ): `analyze`. Every check across the project, grouped by guide stage (1 Problem, 2 Customer needs, 3 Weights, 4 Engineering reqs, 5 Relationships, 6 Roof, 7 Strategy), each with "Show in HoQ".
- **Design strategy box**: `lintStrategy`.
- **Spec sheet rows and Checks panel**: `specFlags` per row, `specSheetFlags` for the sheet. Flags show in a full-width band under each row.
- **Insights tab**: risk factors from `risks`.

Design rules that apply to every message:

- Messages use canonical course terms: customer requirement, engineering requirement, design inputs, function not form, how good is good enough.
- Student-facing text is imperative and sophomore level, with no em or en dashes.
- Priority scores and percentages never appear outside the HoQ. Messages refer to rank only.
- Stakeholder ratings drive advice only. They never enter the priority math.
- Competition rules are a valid source. Overuse is flagged, single use is not.

---

## 1. Customer requirement wording (`lintCR`)

Runs on each customer requirement's text. The empty check returns alone. The absolute and negative rules are exclusive (absolute wins).

| Rule | Trigger | Level | Message (summary) |
|---|---|---|---|
| Empty | No text | Check | Empty requirement. Identify the need or delete the row. |
| Number | Any digit | Fix | Contains a number. This is a design specification, arbitrary at this point. Move it to an engineering requirement target. |
| Form or component | Matches the form list (A.1) | Fix | Customer requirements define function, not form. |
| Points or winning | Matches the competition list (A.3) | Check | Points measure validation, not what the customer needs. Identify the need the points reward. |
| Names the rules | `rule`, `competition`, `regulation` | Note | Identify the need behind the rule. Adds "set the source to Competition rules" when the source is something else. |
| Direction words | `maximize`, `minimize`, "as fast as possible" and similar | Note | Direction belongs on engineering requirements in the roof step. |
| Vague term | Matches the vague list (A.2) | Check | Use clear, unambiguous language. |
| Bundled objectives | `and`, `while`, `plus`, `&`, `/` | Check | May bundle two objectives. Split them into separate requirements. |
| Long | More than 7 words | Note | Customer requirements read best in 2 to 5 words. |
| One-word category | One word ending in -ty, -ness, -ance, -ence, -tion, -sion, -ment, or one of: speed, cost, weight, size, price, time, power, strength, comfort, quality, noise, range, mass, safety, performance | Check | Describe what the product does or is: "Operates safely over people", not "Safety". |
| Efficiency claim | `efficient`, `efficiency`, `optimized`, `high-performance`, `performant` | Check | Efficient in terms of energy, time, or cost? Identify the actual need. |
| Filler word | `effective(ly)`, `properly`, `correctly`, `successfully`, `well`, `as intended`, `adequately` | Check | Adds no information. "Heats food properly" means "Heats food". |
| Engineering variable | Matches the variable list (A.5) | Check | This is a design input. It belongs in an engineering requirement. |
| Importance words | `must`, `should`, `shall`, `needs to`, `has to`, `critical`, `essential`, `crucial`, `mandatory` | Check | Importance belongs in the weight, not the wording. |
| Absolute | `always`, `never`, `every`, `all`, `any`, `perfect`, `zero`, `completely`, `totally`, `fully`, `100%` | Check | Absolutes leave no room for trade-offs. Let the engineering requirement target define how good is good enough. |
| Negative phrasing | `not`, `no`, `don't`, `won't`, `can't`, `without`, `avoid…`, `prevent…` (only when no absolute matched) | Note | State the need positively: "Doesn't tip over" becomes "Vertical stability". |
| Overlap | Another customer requirement shares 67% or more of its key words (see A.6) | Check | May overlap with "…". Merge them or clarify how they differ. Two rows for one need double its weight. |

## 2. Customer requirement checks (`crFlags`, audit stages 2 and 3)

| Rule | Trigger | Level | Where |
|---|---|---|---|
| Weight not set | No weight | Check | Panel, audit |
| Top weight with no rationale | One of the 3 highest-weighted customer requirements has no rationale | Check | Panel, audit |
| Not addressed | Engineering requirements exist and no cell in the row is filled | Fix | Panel, audit |
| No strong relationship | Row is filled but has no 9 | Check | Panel, audit |
| Duplicate | Exact same text as another row (case-insensitive) | Check | Audit |
| Too few | Fewer than 4 customer requirements | Note | Audit |
| Too many | More than 12 customer requirements | Note | Audit |
| No stakeholder tagged | Stakeholders exist and one or more customer requirements have no stakeholder tag | Note | Audit |

## 3. Weights (audit stage 3, needs 4 or more weighted rows)

| Rule | Trigger | Level |
|---|---|---|
| Weight clustering | 40% or more of the weights share one value | Check |
| Everything is important | 75% or more of the weights are 7 or higher | Check |
| Narrow weight range | Highest minus lowest weight is less than 4 | Check |

## 4. Engineering requirement wording (`lintER`)

Runs on name, unit, and target. The empty check returns alone.

| Rule | Trigger | Level | Message (summary) |
|---|---|---|---|
| Empty | No name | Check | Identify the measurable variable or delete the row. |
| No unit | Unit blank | Fix | Every engineering requirement needs a quantifiable unit. |
| No target | Target blank | Fix | No target value. |
| Target has no number | Target has no digit | Fix | A target must be quantifiable. |
| Estimated target | Basis is Estimate | Note | Support it with a calculation, test, or benchmark. |
| Competition points | Name, unit, or target matches the competition list (A.3) | Fix | Points are never target values. Targets measure subsystem performance. |
| Percentage | `%` or `percent` in unit or target | Check | Avoid percentages unless no other way to evaluate the function exists. |
| Design output | Name or unit matches the output list (A.4) | Check | Engineering requirements are design inputs, not a setting of a chosen solution. |
| Component | Name matches the form list (A.1) | Check | Refer to the function, not the shape or material. |
| Direction in name | `maximize` or `minimize` in the name | Note | Set direction in the roof step. |
| Vague term | Name matches the vague list (A.2) | Check | Use a measurable variable. |

## 5. Engineering requirement checks (`erFlags`, audit stages 4 and 5)

| Rule | Trigger | Level |
|---|---|---|
| Not linked | Customer requirements exist and no cell in the column is filled | Fix |
| Only weak relationships | Strongest cell in the column is 1 | Note |
| Direction not set | No direction | Note (panel) |
| Coverage | Fewer engineering requirements than customer requirements | Note (audit) |
| Identical columns | Two filled columns with the same values in every row | Note (audit) |

## 6. Problem and stakeholders (audit stages 1 and 3)

Importance and influence are rated 1 to 4. A rating of 3 or 4 is high. Quadrants: Manage closely (high importance, high influence), Meet their needs (high importance), Keep satisfied (high influence), Monitor (neither).

| Rule | Trigger | Level |
|---|---|---|
| No problem statement | Statement blank | Check |
| No stakeholders | None listed | Note |
| Manage closely, unserved | No customer requirement tagged to the stakeholder | Fix |
| Meet their needs, unserved | No customer requirement tagged. "This stakeholder cannot push back, so missing their needs often goes unnoticed until testing." | Check |
| Keep satisfied, unserved | No customer requirement tagged. Suggests capturing their needs as customer requirements or as hard limits set as engineering requirement targets (safety rule, budget cap). | Check |
| Monitor, unserved | No customer requirement tagged | Note |
| Important but low weights | Importance 3 or 4, 4 or more weights set, and every tagged customer requirement is below the median weight | Check |
| Power over need | Influence 3 or 4, importance 1 or 2, and this stakeholder receives the largest share of priority | Check |
| Top weight serves low importance | The highest-weighted customer requirement is tagged only to stakeholders with importance 1 or 2 | Check |
| All importance 4 | 3 or more stakeholders, every one rated importance 4 | Check |
| Same importance | 3 or more stakeholders, all share one importance rating (not all 4) | Check |
| Same influence | 3 or more stakeholders, all share one influence rating | Note |

Insights and the report also carry an evidence line, "Stakeholders behind the top weights". It names the stakeholders behind the two top-weighted customer requirements and asks the team to confirm the weights when any of them is not high importance. This line is information only, not a check.

## 7. Competition rules overuse (audit)

| Rule | Trigger | Level |
|---|---|---|
| Customer requirements built on the rules | 4 or more customer requirements and 50% or more have source Competition rules | Check |
| Engineering requirements built on the rules | 4 or more engineering requirements and 50% or more have source Competition rules | Check |
| Strategy built on the rules | Half or more of the priority comes from rule-based requirements, or 2 of the top 3 ranked engineering requirements are rule-based. An engineering requirement counts as rule-based when its source is Competition rules or its primary customer requirement's source is. | Check |

## 8. Relationships (audit stage 5)

| Rule | Trigger | Level |
|---|---|---|
| Too many relationships | More than 60% of matrix cells filled | Check |

The guide step "Review each column" also reports, as status only: columns with no relationship, columns with no strong relationship, and columns marked in more than 75% of rows.

## 9. Direction and roof (audit stage 6)

| Rule | Trigger | Level |
|---|---|---|
| Direction missing | Any engineering requirement with no direction | Note |
| Too much max or min | 4 or more engineering requirements and more than 60% set to maximize or minimize | Check |
| Empty roof | 4 or more engineering requirements and no roof correlations | Check |

## 10. Priorities and design strategy (audit stage 7, needs 3 or more engineering requirements with priority)

| Rule | Trigger | Level |
|---|---|---|
| One requirement dominates | The top engineering requirement holds more than 30% of the total weighted priority | Check |
| Top need is a competition outcome | A top-3 weighted customer requirement matches the competition list | Check |
| Top need has no strong link | A top-3 weighted customer requirement has no strong (9) relationship | Fix |
| Top need has no metric | A top-3 customer requirement's strong engineering requirements all lack a numeric target with a unit | Fix |
| Top need outscored | 4 or more engineering requirements, and the highest-weighted customer requirement's best supporting engineering requirement ranks below the top half | Check |
| First through weak links | 4 or more customer requirements, the top-ranked engineering requirement is linked to 60% or more of them, and none of those links is strong | Check |
| Risky with no validation | A top-3 risk item with one or more risk factors (section 13) has an empty How validated field | Check |
| No strategy statement | Strategy blank | Note |

## 11. Trade-offs (roof conflicts, audit stage 7)

A conflict is a roof correlation whose sign fights the two directions of improvement. The higher-ranked side is the winner. Rules are evaluated in this order and the first match applies.

| Rule | Trigger | Level |
|---|---|---|
| Unresolved | Priority gap between the two sides is under 10% | Check |
| Costs a key stakeholder | The loser's primary customer requirement serves a stakeholder with importance 3 or 4, and every stakeholder behind the winner's primary customer requirement has importance 1 or 2 | Fix |
| Balance within one need | Both sides share the same primary customer requirement. Asks for the targets that set the balance and how the team will test that the need is still met. | Check |
| Sacrifices a top need | The loser's primary customer requirement is one of the top 3 weights | Fix |
| Sacrifice | Any other conflict | Check |

## 12. Design strategy statement (`lintStrategy`)

| Rule | Trigger | Level |
|---|---|---|
| Not written | Blank | Note |
| Too short | Fewer than 30 words | Check |
| Top requirements missing | Names none of the top 3 ranked engineering requirements (full name or the part before a comma or parenthesis) | Check |
| No order | None of: first, second, third, top, highest, lead, ahead, before, over, rather than, more than, prioritize, most important, focus | Check |
| Quotes priority numbers | A percentage, "priority score 123", or a 2 to 4 digit number in parentheses | Check |
| Tool as decision maker | "the HoQ/house/tool/matrix/analysis/strategy" followed by puts, places, prioritizes, ranks, decides, chooses, favors, focuses on | Check |
| Manage closely stakeholder missing | A Manage closely stakeholder exists and no word of 4 or more letters from any of their names appears (common words such as team, staff, office excluded) | Check |
| Sacrifice not stated | The roof has conflicts and the text has none of: sacrifice, accept, trade, at the cost/expense, instead, give up, in exchange, compromise | Check |
| Generic phrase | best possible, well-rounded, balanced approach or design, all requirements/aspects/areas, high-quality, performs well, maximize performance/points/score, win the competition | Check |
| No risk | None of: risk, uncertain, unproven, test | Note |

## 13. Risk factors (`risks`, Insights and strategy)

Each engineering requirement collects factors. These are shown as evidence, and they feed the "Risky with no validation" check in section 10.

| Factor | Trigger |
|---|---|
| Only strong link | It is the only strong (9) link for a customer requirement weighted at or above the median |
| Linked to many key needs | Its strong links carry 30% or more of the total customer weight |
| Sacrificed | It loses a roof conflict |
| No stopping point | Set to maximize or minimize and holds 20% or more of the priority |
| No numeric target | Target has no number or unit is blank |
| Target not yet checked | Target basis is blank or Estimate |

## 14. Specification sheet rows (`specFlags`)

Applies to every engineering requirement row (`er`) and every row added in the spec sheet (`sx`). The empty check returns alone. The statement is the edited text, or the generated "name: ≤ target unit" when unedited. Generated statements are never flagged for wording.

| Rule | Applies to | Trigger | Level |
|---|---|---|---|
| Empty | Both | No statement | Check |
| Does not match the HoQ target | er | Edited statement is missing any number in the HoQ target, or the HoQ unit. The unit must start a word ("min" matches "minutes"). Extra numbers are allowed. The statement text turns red. | Fix |
| No value | Both | No digit in the statement | Fix |
| Not traced (HoQ) | er | No relationship to any customer requirement | Check |
| Not traced (added row) | sx | Serves menu not set | Note |
| Competition points | Both | `point`, `score`, `scoring`, `win…` | Fix |
| Maximize or minimize | Both | `maximize` / `minimize` | Check |
| Hedging | Both | should, try to, attempt to, as … as possible, competitively, approximately, ideally, hopefully, if possible, about, around, roughly | Check |
| Vague term | Both | efficient, reliable, lightweight, robust, durable, competitive, fast, quick, easy, simple, good, better, enough, adequate, sufficient | Check |
| Component | Both | Matches the form list (A.1) | Check |
| Percentage | Both | `%` | Note |
| How validated empty | Both | Blank validation. Capstone: required with the final report. ME2110: recommended. | Capstone Check, ME2110 Note |
| No trials or threshold | Both | Validation text has no number | Note |
| No owner | Both | Responsibility blank | Note |
| Not grouped | Both | No subsystem or group | Note |
| Source/Rationale empty | Both, Capstone only | Rationale blank | Note |
| Key metric with no basis | er | Priority rank 1 to 3 and no target basis | Check |
| Key metric is an estimate | er | Priority rank 1 to 3 and basis is Estimate | Note |

In the ME2110 format, Rationale and How validated are not required but are recommended. The sheet says so under its introduction.

## 15. Specification sheet (`specSheetFlags`)

| Rule | Trigger | Level |
|---|---|---|
| Every row a Demand | 4 or more rows and all are D | Check |
| No engineering requirements | The HoQ has none | Check |
| No issue date | Issued blank | Note |

---

## Appendix A. Word lists

Matching is case-insensitive and whole-word unless noted.

**A.1 Form and component (`RX.form`).** motor, servo, solenoid, piston, pneumatic, arm, wheel, gear, spring, rubber band, string, spool, pulley, belt, chain, claw, gripper, ramp, chassis, bracket, magnet, linkage, lever, arduino, teensy, sensor, battery, 3D print…, laser cut…, wooden, plywood, aluminum, acrylic, screw, bolt, tube, tubing, cable, hinge, mousetrap, banana plug. Plurals included.

**A.2 Vague (`RX.vague`).** better, good, nice, best, great, optimal, ideal, improved, enough, very, really, appropriate, adequate, sufficient, awesome, cool.

**A.3 Competition (`RX.comp`).** score, scores, scoring, point, points, pts, win, wins, winning, beat, opponent, opponents.

**A.4 Design output (`RX.output`).** rpm, gear ratio, voltage, pwm, duty cycle, diameter, radius, motor count, number of motors.

**A.5 Engineering variable in a customer requirement (`RXC.engvar`).** torque, rpm, voltage, volt, amp, amperage, current draw, watt, wattage, horsepower, acceleration, velocity, friction, stiffness, inertia, newton, joule, psi, decibel.

**A.6 Overlap key words (`crKeys`).** Words are lowercased. Stop words are removed (articles, prepositions, and common verbs such as keep, make, operate, work, stay, get, do). Common suffixes are stripped and each word is cut to 5 letters. Synonym groups are merged: quick, fast, rapid, speed → fast; cheap, cost, inexpensive, affordable → cost; safe, safety, secure → safe; quiet, silent, noise → quiet. Two customer requirements overlap when the shared keys are 67% or more of the shorter list.
