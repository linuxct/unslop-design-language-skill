---
name: unslop-ui
description: Required for every UI task on desktop web, mobile web, and native or cross-platform apps. Apply before designing, building, changing, or reviewing any page, screen, component, layout, interaction, or interface copy, including new features and small fixes. Skip tasks with no UI impact.
---

# UI design requirements

Apply these standing requirements automatically from the first design decision through implementation, review, and follow-up changes. Never wait for a cleanup request. Apply them only to the UI portion of a task.

Keep the product recognizable. A dense trading table and an illustrated storybook can both pass. Preserve the brief, brand, platform conventions, required wording, consent, warnings, accessibility, and recovery paths. Don't impose a palette, typeface, density, shape, or motion style.

## Start with the task

- Identify the user's goal, what they must know before acting, and what confirms the outcome. Inspect the current screen and a neighboring flow. For new work, start with the brief and target platform.
- **P1.9 Familiar flows.** Study a working example of the same task when available. Borrow the useful relationship, not the look: a checkout keeps the final total beside the purchase action. Don't claim to have inspected a reference you haven't seen.
- For a review, report findings without editing. For a build or fix, implement and verify within scope. Reuse the project's design system and applicable platform or component guidance.
- Treat the checks below as design constraints and acceptance criteria. For an audit, track each as verified, needs a fix, not applicable, or unverified. Source searches for hardcoded metrics, status flags, generic labels, arbitrary style values, nested dialogs, and animation delays give leads, not verdicts. Check the actual data path and rendered behavior.

## Trust the information

- **P2.9 Real numbers.** Trace counts, ratings, stock, percentages, and progress to real inputs. Keep sample figures out of shipped screens. Unknown isn't zero. Omit unavailable metrics or explain the gap; use indeterminate progress when the total is unknown.
- **P2.3 Real presence.** Show live, online, or syncing indicators only while supported by current state. A scheduled event gets a time. If updates stop, don't keep advertising freshness.
- **P3.1 Real photos.** Don't pass off a drawing or gradient as a missing product photo. Use actual imagery, a neutral fallback, or omit the slot. Keep intentional illustration where it's the content.

## Words, decisions, and feedback

- **P1.2 Remove repetition.** Cut subtitles that echo headings and hints that narrate controls. Keep persistent labels, non-obvious constraints, and consequences beside the decision. A placeholder isn't a label.
- **P1.4 Plain copy.** Use short, direct sentences in the product's voice and the user's language. Read them aloud. Each should add a fact or help someone act.
- **P3.7 Concrete claims.** Replace generic promises like “supercharge your workflow” with what people can actually do, such as “Export all receipts as one PDF.” This applies to landing pages too.
- **P4.6 Customer vocabulary.** Translate internal codes and jargon into recognizable outcomes. Prefer “Waiting for Wi-Fi” over `NETWORK_PENDING`. Keep exact units, terms, and diagnostic details where the audience needs them.
- **P2.6 Action labels.** Name the action and object. Use `Delete draft` rather than `Yes`, `OK`, or `Confirm`. Repeat the destructive verb at confirmation. Keep familiar dismissal labels like `Cancel`.
- **P4.3 Useful errors.** Identify the failed operation, known cause, what was saved, and a viable next step. Mark the affected field. If the cause is unknown, don't invent one or offer a retry that cannot help. Preserve input and announce the error accessibly.
- **P4.2 Proportionate feedback.** A visible state change usually confirms itself. Skip the success toast for a switch flip. Use additional feedback for off-screen outcomes, async completion, or undo. Don't hide important failures in transient messages.
- **P3.6 Action hierarchy.** Emphasize at most one primary action per decision. Keep alternatives available but quieter. Split competing decisions into steps if needed. Reading and browsing don't require a primary button.

## Visual meaning

- **P3.4 Color.** Use consistent semantic colors for state, actions, and categories. Give category systems a key when needed. Never rely on color alone. Preserve brand expression; don't assign arbitrary hues for variety.
- **P1.6 Badges.** Emphasize exceptions such as `Delayed`. Leave routine states plain or omit them. If status comparison is the task, retain the status column. Filter controls and selected values aren't status badges.
- **P1.1 Edge stripes.** Remove decorative colored left borders on rows and cards. Preserve meaningful selection indicators, focus outlines, and data cues.
- **P2.1 Surface effects.** Avoid unmotivated glows, gradients, and colored shadows on text, controls, and panels. Keep intentional brand treatments and cues that communicate depth or state.
- **P4.7 Background patterns.** Remove ornamental grids and dot fields. Keep functional grids on plots, maps, and editing canvases.
- **P3.8 Boundaries.** Group with alignment and space first, dividers second. Prefer a single enclosing border over boxes inside boxes. Keep controls, focus, and contrast legible.
- **P2.4 Heading labels.** Drop the small uppercase line above a heading when it just repeats the section. Keep real context such as a breadcrumb or account name.
- **P4.9 Ordering.** Number sequences, instructions, or rankings, not unrelated features or benefits.
- **P2.8 Ornaments.** Remove decorative symbols from labels and separators. Keep meaningful notation, punctuation, and writing-system characters.
- **P4.5 Direction.** Don't append arrows to ordinary actions. Keep directional cues for actual navigation, disclosure, or external destinations. Respect reading direction.
- **P2.2 Icons.** Use the product's icon family, consistent sizing and stroke weight, or text alone. Don't substitute emoji for controls. Leave user content and reactions intact.
- **P3.2 AI actions.** Say what the feature does, such as `Summarize notes`. Don't use sparkles or a magic wand as shorthand for AI.

## Consistency across screens

- **P4.1 Shared structure.** Compare adjacent screens side by side. Keep headers, row rhythm, button treatment, and label casing consistent. Correct drift in the shared primitive rather than patching each instance.
- **P2.10 Controls.** Find the existing component before building another. Equivalent choices with the same constraints should use the same control and behavior.
- **P2.7 Typography.** Use a small set of existing text roles. Avoid one-off font sizes. Build hierarchy with weight and spacing too, without preventing system text scaling.
- **P3.9 Width.** Share content widths and gutters within each layout family. Allow genuine exceptions such as a wide editor or a narrow reading column.
- **P3.10 Alignment.** Check edges, text baselines, icon alignment, and repeated padding against shared spacing tokens. Check both ends of a row and all breakpoints.
- **P4.10 Corners.** Use consistent radii for equivalent controls. Where rounded surfaces nest, keep curves concentric: inner radius is approximately the outer radius minus the inset, never below zero. Clip media, not focus rings.
- **P3.3 Formatting.** Use shared locale-aware formatters for dates, times, currencies, quantities, units, and precision. The same value should read consistently in a list and its detail view.
- **P4.4 Numeric columns.** Right-align comparable amounts, line up decimals and totals, and use tabular figures when available. Identifiers and phone numbers aren't quantities.

## Interaction and transitions

- **P1.3 One modal layer.** Use inline choices, change steps in the current dialog, or navigate to another screen. Don't stack app-owned sheets or dialogs. Back, Cancel, and dismissal must preserve draft, scroll, and focus unless the user explicitly discards them.
- **P1.8 Row targets.** Make the whole single-action row, including padding, one semantic link, button, or choice with one accessible name and focus stop. Give secondary controls separate targets. Never nest controls, trigger two actions on one tap, or make a row a surprise destructive action.
- **P3.5 Input feedback.** Give actionable rows a clear hover treatment and appropriate pointer cursor, visible keyboard focus, and pressed feedback on touch. Don't suggest static rows are actionable or require hover to discover an action.
- **P2.5 Scrolling.** Prefer native scroll behavior and indicators. Avoid competing scroll regions and accidental horizontal overflow. Keep custom scrollbars discoverable and usable without covering content. Make intentional overflow, such as a wide table, reachable by keyboard and touch.
- **P1.7 Stability.** Reserve space for media, font changes, data, and feedback. Keep targets still as content arrives and preserve reading position on refresh. Allow reflow for zoom, translations, and larger text; never clip content to fake stability.
- **P1.10 Loading.** Reuse one skeleton per content type matching the final geometry at the current width. Don't flash a grid, empty notice, then rows. Show empty only after a successful empty result. Preserve usable content on refresh when safe, distinguish failure from empty, and announce loading once. Skip skeletons for instant work.
- **P4.8 Motion.** Show usable content immediately. Don't stagger fades or scroll reveals that delay reading or interaction. Use motion to explain changes or continuity and honor browser and OS reduced-motion preferences.

## Verify and finish

**P1.5 Subtract twice.** Remove misleading data first, then unnecessary copy and decoration. Resolve inconsistencies and interaction problems. Inspect the result again: what draws attention first, and what would break if it disappeared? Keep useful density. Stop when removing more would cost comprehension, identity, or control.

Compare the same content and state before and after a change. Check supported themes, slow loading, empty, failure, retry, cancellation, and success where relevant. Exercise the primary path with realistic data in a safe environment. Run the project's relevant checks.

- **Desktop web:** Check wide and reflow widths, zoom, long labels, and delayed media. Use pointer and keyboard separately. Follow Tab order, activation, Escape, and focus return. Preserve link behavior, including opening in a new tab.
- **Mobile web:** Also check narrow screens and touch without hover. Tap row padding and secondary controls separately. Open the keyboard, reach the last field and action, and go Back. Check browser chrome, safe areas, orientation changes, and overflow.
- **Mobile apps:** Use the target OS's controls, navigation, and touch target guidance. On a simulator or device, check enlarged text, screen reader names and actions, keyboard and safe-area insets, platform Back or swipe dismissal, and background/resume with an unfinished task.

A responsive site needs both web passes. A desktop resize doesn't verify a software keyboard or touch. Never claim a visual or behavioral pass from source alone. If only a screenshot is available, separate visible findings from untested behavior.

Lead reviews with the highest-impact findings: location, problem, user consequence, smallest fix. For implementation, summarize changes, important intentional exceptions, checks performed, and any unverified surfaces. Don't recite the checklist.

Source key: `Ppart.item` follows @gkurttech's *How to unslop your UI* [1](https://x.com/gkurttech/status/2136014514784989589), [2](https://x.com/gkurttech/status/2136422260567314558), [3](https://x.com/gkurttech/status/2137095387035128179), [4](https://x.com/gkurttech/status/2137453999968153607). Coverage cross-checked against [0x-70da's audit](https://github.com/0x-70da/agent-skills/tree/09cfa49b2b24129a8fdbb2f738e04d12a24a91ba/skills/unslop-ui). When maintaining this skill, check new examples against existing rules, preserve source IDs, and merge refinements instead of duplicating them.
