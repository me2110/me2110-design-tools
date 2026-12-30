# Function Tree

The third tool in the suite. It follows the Canvas page "Design Tool: Functions Tree" and shares the project file with the HoQ and the Specification Sheet. Checks are defined in [lint-rules.md](lint-rules.md), sections 16 to 18.

## The tree

- **Layout:** the primary function sits at the top, sub-functions form columns, and tasks nest under each sub-function. This matches the Canvas slider-crank figure.
- **Node format:** each node is **[Verb] [noun]**, with optional context, for example "Lower payload to the ground".
- **Card markers:** each card shows its requirement tags as colored squares (CR identity colors, lighter when inherited from a task), an ER count, Qualities, DOF count, a "Prototype first" marker, and ⚠ when flagged.
- **Editing:**
  - Select a card to edit it in place. The card becomes a small form with three underlined fields (Verb, Noun, Context), each with a small label. Enter moves to the next field, and Enter on Context or Escape finishes. The Function panel holds everything else.
  - "+ Task" sits under each column, and "+ Sub-function" sits under the tree.
  - The panel moves a node up or down, out a level, or under the node above, and deletes it. Deleting a node with children asks for confirmation.

## Function panel

- **Preview and suggestions.** The panel shows the full statement and suggests library entries as the verb is typed in the tree.
- **Motion.**
  - Six DOF tiles: Slide X, Y, Z and Turn X, Y, Z. A free tile is motion the function needs.
  - The tiles start from the verb's library entry, and students can change them. Motion can be added to any verb or removed.
  - Motions linked by the mechanism, such as turn and advance in a screw, count as one DOF.
- **Illustration.**
  - Motion verbs show an animated 3D example with an orange arrow for each DOF. Free tiles drive the animation.
  - Drag to orbit, Play/Pause to animate, and ◀ ▶ to turn the view. Nothing plays until Play is pressed.
  - The caption states that the tree records the motion, not the mechanism. Mechanisms belong in the Morph Chart.
  - Other verbs show an animated flow diagram in the Pahl and Beitz convention: thick line for material, thin for energy, dashed for signal.
- **Qualities.** Quality words such as "smoothly" move out of the statement into this list. Each quality needs a customer requirement tag and at least two engineering requirement tags (the constellation principle).
- **Traces to.** CR and ER tags, toggled by hand. Tags carried by tasks below show dashed, marked "from a task".
- **Risk.** Not set, Low, or High: prototype first. High marks the killer experiment.
- **Off the shelf (COTS).** A purchased part or proven module already performs this function. COTS functions are low risk: verify them, do not prototype them. Cards show a COTS marker.
- **Depends on.** Links to functions that must work before this one can be built or tested. The panel also lists "Needed by" for the reverse direction. Deleting a node removes links to it.
- **Note.** Assumptions, open questions, and test ideas.

## Verb library

There are 80 entries in 10 families based on the NIST functional basis (Hirtz et al., 2002):

- Guide motion
- Transmit and convert motion
- Connect and secure
- Store and supply energy
- Control magnitude
- Convert energy
- Move material
- Separate and combine
- Sense and signal
- Support and protect

Each entry has a verb, a default noun, a definition, example nouns, and either default DOF with example mechanisms or an input and output flow. The library supports search and filtering by family. Selecting a card opens it large, with "Use for the selected function" or "Add as a new function".

### Working together

The Library has two views, **Verbs** and **Working together**. Working together shows that no function is useful on its own. Each example is a small mechanism with its function tree beside it, and every leaf names a part and the one job it does.

- **Rotate:** a lever on a pin joint. Joint branch: pin (locate lever radially), retaining clip (constrain axial travel), upright (carry radial load to ground), bushing (minimize friction during rotation). Lever branch: amplify input force. The pin is only the fulcrum and carries radial load, not torque.
- **Slide:** a carriage on a dovetail rail with a return spring. Joint branch: rail (guide carriage in a straight line), dovetail (hold carriage down on the rail), end stop (limit travel), wear strips (minimize friction while sliding). Spring branch: return carriage to start.

Hovering a leaf highlights its feature. Clicking a leaf, or the feature on the model, removes it and plays the failure (the lever walks off the pin, the carriage overruns the rail, and so on). **Guess first** hides the leaves until students click each feature on the model. The models are isometric SVG drawn in the mechanism colors, so this view needs no download. Source: the `FTSYS` module in `src/function-tree/ft.js`.

## Animated mechanisms

There are 19 mechanisms, built from primitives in Three.js r128. The script is loaded from cdnjs the first time an illustration is needed. Without a connection, the DOF tiles still describe the motion.

- **The eight in the course graphic:** fixed, revolute, prismatic, cylindrical, screw, spherical, gear pair, cam and follower.
- **Eleven more:** planar, rack and pinion, belt and pulleys, universal joint, slider-crank, lever, spring, ratchet and pawl, rolling wheel, winch spool, brake.

The colors match the course graphic: blue frame, copper moving part, green second part, orange DOF arrows.

## Traceability

- **Manual tags only.** Nothing is pushed into the tree or generated from the HoQ. When a tag has a strong (9) relationship in the HoQ, the panel suggests the requirement on the other end. The team adds each suggestion one at a time. The tree and the HoQ describe the same design from two directions, and the team decides how they connect.
- **Roll-up.** Tags on tasks count for every function above them.
- **Coverage table.** Rows are customer requirements by weight, then engineering requirements. Columns are sub-functions. Each cell counts the functions in that branch carrying the tag. A row with no counts is a gap. A column with no counts is a branch no requirement asks for.

## Guided walkthrough (7 steps)

1. Define the primary function (what the solution does, and the scope of the project)
2. Break it into sub-functions (necessary, independent, comprehensive)
3. Decompose into tasks
4. Check the wording (part names, design decisions, two functions, quality words)
5. Define the motion
6. Trace to requirements
7. Identify the killer experiment

## Prototyping plan

The Plan tab turns the Risk, COTS, and Depends on flags into an ordered plan. The team sets the flags, and the plan follows from them.

1. **Prototype first:** High risk and not COTS. These are the killer experiments.
2. **Prototype early:** not High risk, not COTS, and two or more functions depend on it, directly or through a chain.
3. **Buy and verify:** COTS. Check the datasheet against the engineering requirement targets, then verify on arrival.
4. **Build later:** remaining tasks.

Within each group, functions with more dependents come first, then functions serving a higher-weighted customer requirement. The plan reports rank only, never weights or priority scores. Each entry lists why it is there, what to measure (the tagged engineering requirements and targets), how to validate (their How validated text from the spec sheet), the node note, and what depends on it. The plan also flags tasks with no risk set and functions marked both COTS and High. Copy plan as text and Print-ready plan export it.

## Export

The Export tab offers three figures, each with a preview, SVG, and PNG:

- **Report figure with traceability.** Monochrome, sized for a report page. Each box lists the customer requirements (C1, C2) and engineering requirements (E1, E2) it delivers, with DOF and qualities. A key below lists every requirement with its weight or target. ★ and a heavy border mark the function to prototype first. C and E numbers follow the HoQ row and column order.
- **Slide figure.** 16:9 (1600 × 900) for PowerPoint or Google Slides, in the style of the ME1670 Canvas function tree figure: light gray primary box with bold text, white sub-function boxes with ink outlines, and task cards tinted and outlined in one muted color per branch (steel blue, clay, sage, plum, sand, teal, rose, gray). No tags. Levels below tasks collapse to "+n more". A star in the branch color marks the function to prototype first, with a small key in the corner. Type scales up to fill the slide and shrinks only as needed to fit.
- **Plain tree.** Monochrome with no tags, matching the Canvas example figure.

The text version, in the Canvas "Text version" format, is the accessible alternative to every figure.

## Source

The Function Tree code lives in `src/function-tree/`:

- `lib.js`: verb library and word lists.
- `mech.js`: 3D mechanisms.
- `ft.js`: tool.
- `ft.css`: styles.
- `sample_ft.js`: sample tree.

`src/build.py` copies these files into `index.html` between the `FTCSS` and `FTJS` markers. Edit the files in `src/function-tree/`, then run `python3 src/build.py`.
