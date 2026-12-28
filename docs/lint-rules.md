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
- **Audit panel** (HoQ): `analyze`. Every check across the project, grouped by guide stage (1 Problem, 2 Customer needs, 3 Weights, 4 Engineering reqs, 5 Relationships, 6 Roof, 7 Strategy, 8 Existing products), each with "Show in HoQ".
- **Design strategy box**: `lintStrategy`.
- **Spec sheet rows and Checks panel**: `specFlags` per row, `specSheetFlags` for the sheet. Flags show in a full-width band under each row.
- **Insights tab**: risk factors from `risks`.
- **Morph Chart and Evaluation Matrices**: the Checks tab in each tool.
- **Function Tree**: node flags in the Function panel and on each card (⚠), and every check in the Checks tab, grouped as Common mistakes, Structure, Wording, Motion, Traceability, and Risk.

Design rules that apply to every message:

- Messages use canonical course terms: customer requirement, engineering requirement, design inputs, function not form, how good is good enough.
- Student-facing text is imperative and sophomore level, with no em or en dashes.
- Priority scores and percentages never appear outside the HoQ. Messages refer to rank only. Evaluation messages refer to order and reasons, never to totals.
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
| Single-metric need (constellation) | One of the 3 highest-weighted customer requirements has a strong relationship but fewer than two engineering requirements at 3 or 9 | Check | Panel, audit (stage 5) |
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
| Quality, not a variable | Name contains smooth(ness), quiet(ness), reliable/reliability, comfort(able), stable/stability, durable/durability, usable/usability, ease of use, quality, performance, robust(ness), or safety | Check | A quality is predicted by several independent measurements. Measure its facets (for smooth motion: vibration amplitude, speed variation, peak jerk). Together they form a constellation. |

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
| Source/Rationale empty | Both, Capstone only | Rationale blank, and no benchmark product cited | Note |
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

## 16. Constellation principle (HoQ and Function Tree)

A customer need is rarely predicted by one number. Engineering requirements should form a **constellation**: several independent parameters, each passing its own verification test, that together predict validation, whether the customer's need is met. Quality words such as smooth, quiet, safe, or reliable are the usual signal that a constellation is needed. The rules that apply this principle:

- Single-metric need (section 2): a top-3 customer requirement measured by fewer than two engineering requirements.
- Quality, not a variable (section 4): an engineering requirement named for a quality.
- Quality word and Quality not traced (section 17): a quality word in a function, and a function quality with fewer than two engineering requirement tags.
- The HoQ guide step "Review each row" coaches the idea for the heaviest rows.

## 17. Function tree nodes (`fnFlags`)

Each node is [Verb] [noun] [optional context]. Depth 0 is the primary function, depth 1 a sub-function, depth 2 and below a task. The empty check returns alone.

| Rule | Trigger | Level |
|---|---|---|
| Empty | No verb, noun, or context | Check |
| No verb | Verb blank | Fix |
| No noun | Noun blank, unless a common-mistake rule already explains the verb | Fix |

### Common mistakes (`fnMistakes`, run first)

When one of these explains the verb, the generic verb checks below are skipped so the student sees one clear message.

| Rule | Trigger | Level | Coaching |
|---|---|---|---|
| Objective, not a function | Any word is an objective: safety, reliability, durability, efficiency, quality, performance, comfort, aesthetics, appearance, usability, ease of use, affordability, cost, value, accuracy, precision, stability, robustness, sustainability, portability, convenience, simplicity, style, satisfaction, success, fun, experience, functionality, effectiveness, versatility, maintainability, compliance, lightness, strength | Fix | Capture it in a customer requirement, measure it with a constellation of engineering requirements, and keep the functions that deliver it. Each objective has its own hint, for example safety: "Detect obstacles", "Stop motion on command", "Shield people from moving parts". |
| Part, not a function | The verb is a part (battery, motor, servo, wheel, sensor, frame, spring, gripper, gear, propeller, magnet, and others) or any form word (A.1) | Fix | Ask what the part does. Each common part maps to a suggested function, for example Battery → "Store energy", Motor → "Convert electrical energy to rotation". |
| Team activity | Verb is design, build, test, buy, purchase, program, code, assemble, manufacture, fabricate, research, brainstorm, prototype, model, CAD, plan, schedule, order, print, solder, wire, debug, sketch, iterate, redesign, calibrate | Fix | The tree lists what the product does in use, not what the team does. |
| Has a subject | First word is user, operator, driver, robot, system, it, the, a, device, product, drone, vehicle, machine, we, team, student(s) | Check | Start with the verb: "Steer vehicle", not "Robot steers vehicle". |
| Constraint, not a function | Verb is weigh, fit, cost, comply, meet, follow, obey, satisfy, last, survive, or the text has less than, more than, at most, at least, under, within, below, or above followed by a number | Check | Constraints belong in the specification sheet. |
| Target, not a function | Verb is maximize, minimize, optimize, improve, enhance, boost, achieve, guarantee | Check | Direction and amounts belong on engineering requirements. Increase, decrease, and reduce are allowed (functional basis Change magnitude). |
| Negative | not, no, don't, doesn't, never, without | Check | State it positively. Prevent and Limit are good verbs for unwanted outcomes. |
| Property, not a function | Verb is be, look, feel, seem, appear, become | Check | Capture the property in a customer requirement and name the action that delivers it. |

### Other node rules

| Gerund | Verb ends in -ing and is not a listed verb. Suggests the base form when it can find one. | Check |
| Vague verb | make, do, handle, manage, use, utilize, have, be, get, work, deal, perform, ensure, go, put (skipped when a common-mistake rule fires) | Check |
| Not a verb | Verb not in the library or the extra verb list (A.7) and ends like a noun (-tion, -sion, -ment, -ness, -ity, -ance, -ence, -er, -or, -ism) | Check |
| Unlisted verb | Verb not in the library or the extra verb list, otherwise | Note |
| Long verb | Verb field has more than two words | Note |
| Design decision | "using", "use of", "with a", "via", "by means of", "powered by", "made of/from" in the noun or context, or the verb is Use or Utilize | Fix |
| Names a part | A form or component word (A.1 plus A.8), with no design-decision phrase. Primary function or sub-function: Check. Task: Note (fine when the part is fixed by the rules or an earlier decision). | Check or Note |
| Quality word | A quality word (A.9) in the noun or context. Offers "Move to Qualities", which strips the word and stores it on the node. | Check |
| Two functions | `and`, `while`, `plus`, `&`, `/` in the noun or context | Check |
| Points | Matches the competition list (A.3) | Check |
| Vague word | Noun or context matches the vague list (A.2) | Note |
| Number above task level | Any digit at depth 0 or 1 | Check |
| Number not traced | Any digit at depth 2 or more, and the node has no engineering requirement tag | Note |
| Long | More than 8 words | Note |
| Problem statement | Primary function contains need(s), want(s), way to, problem, so that, in order to, because, without having to, struggle(s). Naming who receives the function (students, people) is allowed. | Check |
| Repeats parent | Same text as the parent | Check |
| Duplicate | Same text as a sibling | Check |
| Motion needed | The verb's library entry frees motion, and every DOF tile on the node is fixed | Check |
| Motion not removed | The verb's library entry removes all motion (hold, fasten, mount), and a DOF tile is free | Check |
| Single child | Exactly one child. Coaching only: the children of a node must together do everything the parent does (the 100% rule), so one child usually restates the parent or has missing siblings. | Note |
| Many children | More than 7 children | Note |
| Deep | Depth greater than 4 | Note |
| Quality not traced | The node has Qualities and lacks a customer requirement tag or has fewer than two engineering requirement tags | Check |

## 18. Function tree as a whole (`fnTreeChecks`)

| Rule | Trigger | Level |
|---|---|---|
| No primary function | Tree empty | Check |
| Too few sub-functions | Fewer than 2 sub-functions | Note |
| Sub-function not decomposed | 3 or more sub-functions, and one has no tasks | Note |
| Top need not traced | One of the 3 highest-weighted customer requirements is not tagged on any node | Check |
| Need not traced | Any other customer requirement not tagged on any node | Note |
| Engineering requirement not traced | Not tagged on any node | Note |
| Branch with no reason | Customer requirements exist and a sub-function's whole branch has no tags | Note |
| Overloaded function | A node tagged with 4 or more customer requirements | Note |
| No killer experiment | 6 or more nodes and none marked High risk | Note |
| Circular dependency | Following Depends on links from a node leads back to it | Check |
| COTS and High risk | A node marked both COTS and High risk. A purchased part is usually low risk; if the risk is integration, keep High and clear COTS. | Note |
| Tasks not assessed | Shown in the Plan tab: leaf tasks with no risk set and not COTS | Note |

Tags roll up: a tag on a task also counts for every function above it in the coverage table and the branch checks. Tags are never generated automatically.

## 19. Morph chart (`mcRowFlags`, `mcChecks`)

| Rule | Trigger | Level |
|---|---|---|
| No rows | The function tree has no sub-functions | Check |
| No options | A row has no options | Check |
| Few options | One or two options. Note when the function is COTS. | Check or Note |
| One working principle | 3 or more options, all with the same working principle | Check |
| Many options | More than 7 options in a row | Note |
| No label | An option label is blank | Check |
| Duplicate option | The same label twice in a row | Check |
| Placeholder | The label matches the placeholder list (`MC_VAGUE`) | Check |
| No image credit | An added image has no credit | Note |
| No working principle | An option has none set | Note |
| Long chart | More than 15 rows | Note |
| Few concepts | Options exist and there are fewer than 3 concepts | Note |
| Incomplete concept | A concept has a row with no option chosen | Check |
| Identical concepts | 3 or more shared rows, all with the same choice | Check |
| Near-identical concepts | 4 or more shared rows, one different choice | Note |

## 20. Benchmarking and evaluation (`prFlags`, `evChecks`, `evDecisionFlags`)

| Rule | Trigger | Level |
|---|---|---|
| Product ratings have no source | An existing product has a rating and a blank source. Shown in the HoQ panel and audit. | Check |
| Nothing to evaluate | No customer requirements, no concepts, or no datum | Check |
| Few concepts | Fewer than 2 concepts compared with the datum | Note |
| Unnamed criterion | An added criterion has no text | Check |
| Concept changed | A concept's options differ from when it was first rated. "Ratings still hold" clears it. | Check |
| Criterion does not separate | 2 or more concepts, all with the same sign and, for HoQ criteria, no difference in rating | Note |
| Rating contradicts the sign | Marked + with a rating at or below the datum, or marked − with a rating at or above it | Check |
| No reason | Compared on one of the 3 highest-weighted criteria with no reason | Check |
| Best on everything | 3 or more criteria, and one concept is best or tied on all of them and better on at least one | Check |
| Order is sensitive | Level 3 complete, and changing one rating by one step would tie or reverse the two leading concepts | Check |
| Does not meet a Demand | A Demand is marked Does not meet | Check |
| Total used as the reason | The decision contains score, points, or total, or a number equal to a level 3 total above 10 | Check |

## Appendix A. Word lists

Matching is case-insensitive and whole-word unless noted.

**A.1 Form and component (`RX.form`).** motor, servo, solenoid, piston, pneumatic, arm, wheel, gear, spring, rubber band, string, spool, pulley, belt, chain, claw, gripper, ramp, chassis, bracket, magnet, linkage, lever, arduino, teensy, sensor, battery, 3D print…, laser cut…, wooden, plywood, aluminum, acrylic, screw, bolt, tube, tubing, cable, hinge, mousetrap, banana plug. Plurals included.

**A.2 Vague (`RX.vague`).** better, good, nice, best, great, optimal, ideal, improved, enough, very, really, appropriate, adequate, sufficient, awesome, cool.

**A.3 Competition (`RX.comp`).** score, scores, scoring, point, points, pts, win, wins, winning, beat, opponent, opponents.

**A.4 Design output (`RX.output`).** rpm, gear ratio, voltage, pwm, duty cycle, diameter, radius, motor count, number of motors.

**A.5 Engineering variable in a customer requirement (`RXC.engvar`).** torque, rpm, voltage, volt, amp, amperage, current draw, watt, wattage, horsepower, acceleration, velocity, friction, stiffness, inertia, newton, joule, psi, decibel.

**A.6 Overlap key words (`crKeys`).** Words are lowercased. Stop words are removed (articles, prepositions, and common verbs such as keep, make, operate, work, stay, get, do). Common suffixes are stripped and each word is cut to 5 letters. Synonym groups are merged: quick, fast, rapid, speed → fast; cheap, cost, inexpensive, affordable → cost; safe, safety, secure → safe; quiet, silent, noise → quiet. Two customer requirements overlap when the shared keys are 67% or more of the shorter list.

**A.7 Extra accepted verbs (`FT_VERBS_EXTRA`).** About 120 common action verbs that are not in the illustrated library (accept, adjust, align, clamp, deploy, detach, eject, extend, grip, launch, lock, navigate, retract, seal, shield, steer, trigger, and so on). The full list is in `src/function-tree/lib.js`.

**A.8 Extra form words for the function tree (`FT_FORM_EXTRA`).** steel, aluminium, wood, plastic, PLA, ABS, foam, cardboard, velcro, zip tie, glue, tape, hot glue, propeller(s), rotor, quadcopter, Raspberry Pi, camera, ultrasonic, servos, motors, batteries, wheels, gears, springs, PCB, breadboard, microcontroller, solenoids, pneumatics, rubber, string, fishing line, magnets.

**A.9 Quality words (`FT_QUAL`).** smoothly, smooth, quietly, quiet, silently, safely, safe, quickly, quick, fast, rapidly, reliably, reliable, efficiently, efficient, accurately, accurate, precisely, precise, gently, gentle, securely, consistently, easily, easy, comfortably, comfortable, stably, steadily, steady, cheaply, cheap, lightly, robustly, durably, firmly, evenly, cleanly, hot, warm, cold, fresh, intact, neatly, well, properly, effectively, strongly, strong, tightly, slowly.
