---
name: unslop-ui
description: Required for every UI task on desktop web, mobile web, and native or cross-platform apps. Apply before designing, building, changing, or reviewing any page, screen, component, layout, interaction, or interface copy, including new features and small fixes. Skip tasks with no UI impact.
---

# UI design requirements

These are standing requirements for desktop web, mobile web, and mobile apps. Apply them automatically from the first design decision through implementation and review, including follow-up changes. Never wait for a cleanup request or a command. For mixed tasks, apply them only to the UI. Skip them entirely for work with no UI impact.

Make it easy to tell what matters, what will happen next, and what just happened. Keep the product recognizable. A dense trading table and an illustrated storybook can both pass.

## Start with the task

- Identify the screen, the user's goal, and the information they need at the point of decision. On a browsing or reading surface, the content may be the goal. Don't invent a call to action.
- Inspect the existing screen and a nearby flow. Reuse the product's components, vocabulary, visual hierarchy, and interaction conventions. For new work, follow the brief and the target platform. These rules prescribe no palette, typeface, spacing scale, density, shape, or motion style.
- Respect the requested scope. Keep mandated wording, functionality, consent, warnings, accessibility, and recovery paths. If asked for a review, report findings without editing. If asked to build or fix, make the changes and verify them.

## Ten checks

Use each applicable check as a design constraint before building, then as an acceptance check on the finished flow. In reviews, identify what the user might miss, misread, or hit by mistake.

1. **Remove decorative colored left borders.** Don't stripe every card or row to make similar items look different. Group with alignment, spacing, or the product's existing separators. Keep meaningful focus, selection, and data cues; never rely on color alone to convey state.

2. **Delete redundant text.** Remove prose that narrates the controls. `Account` plus a named account needs no “Choose the account you want to use.” Keep constraints and consequences that change a decision, next to the relevant field or action. Never trade a persistent label for a placeholder.

3. **Never stack app-owned modals.** Put a small choice inline. For a deeper task, replace the current step or navigate to a new screen. A discard confirmation can replace the editor's contents without losing its draft. Back, Cancel, and dismissal must return to a predictable place with input, scroll, and focus intact.

4. **Write plain copy.** Name things as users know them. Use a specific verb and object when the outcome matters: `Upload files` instead of `Let's go`. Put ongoing status and errors where they can be noticed and announced. Say what failed, what was saved, and what the user can do when known. Preserve the product's voice and language.

5. **Critique the rendered result, then subtract again.** Look away, then look back. What draws the eye first? Does it help the task? Try removing the strongest competing element. A greeting, aggregate metrics, and booking-source notes may distract from finding today's arrivals; those same metrics may be the point of a reporting screen. Keep the change only if the task gets easier without losing information people need.

6. **Reserve badges for exceptions.** If every shipment says `On time`, a delay is hard to spot. Emphasize `Delayed`; leave normal states unaccented. Where comparing status is the task, keep a plain status column. Filter controls and selected values are not status badges.

7. **Prevent unexpected layout shifts.** Reserve the right space for late media, fonts, data, and feedback. Keep the target under the user's finger or pointer as updates arrive. Preserve the reading position on refresh. Allow intended reflow for zoom, long translations, and larger text; never clip content to fake stability.

8. **Make the whole single-action row work.** Include its label, padding, and trailing area in one semantic link, button, or choice. Provide one accessible name, one focus stop, and visible interaction feedback. If a row also has a switch, menu, or other action, give each control a separate, non-overlapping target. Never nest interactive controls or let a secondary tap also open the row. Don't turn static data or destructive actions into surprise hit areas.

9. **Study real flows before inventing one.** Compare a working product screen, supplied reference, or platform example that solves the same task. Borrow the useful relationship, not its look: a checkout puts the final total beside the commitment, even if the form above changes. If no reference is available, rely on platform conventions; don't claim to have inspected an app you haven't seen.

10. **Use one truthful loading layout.** When a skeleton helps, match the final content's structure at the current width. An inbox loads as message rows, not a grid, then an empty notice, then bars. Show empty only after a successful empty result. Keep usable content during refresh when safe, distinguish failure from empty, and expose loading status once to assistive technology. Don't add a skeleton to an instant operation.

## Verify on the target surface

Inspect the rendered result, not just the code. For a redesign, compare the same content and state before and after. Exercise the primary path, cancellation, and relevant slow, empty, error, retry, and success states with realistic data. Use a safe test environment for consequential actions.

- **Desktop web:** Check a wide window and the point where the layout reflows. Use pointer and keyboard separately. Follow Tab order, visible focus, activation, Escape, and focus return. Check zoom and long labels. Preserve real link behavior, including opening in a new tab.
- **Mobile web:** Also test a narrow viewport and touch without hover. Tap row padding and secondary controls separately. Open the software keyboard, scroll to the last field and action, and go Back. Check browser chrome, safe areas, orientation changes, and unintended horizontal scrolling.
- **Mobile apps:** Use the target OS's navigation, controls, and touch target guidance, including in cross-platform frameworks. On a simulator or device, check enlarged system text, screen reader names and actions, keyboard and safe-area insets, platform Back or swipe dismissal, and returning from the background with an unfinished task.

A responsive website needs both web passes. A desktop resize alone doesn't verify touch, a software keyboard, or native navigation. If only a screenshot, mockup, or source is available, distinguish visible issues from behavior that still needs testing.

## Finish

Repeat the subtraction pass after fixes. Stop when the task, necessary context, and consequences are clear and further removal would cost comprehension or control. Don't manufacture findings or a redesign to satisfy a checklist.

For reviews, lead with the highest-impact findings: **where → observable problem → user consequence → smallest fix**. For implementations, summarize what changed, what you exercised, and any unverified surfaces. Don't recite all ten rules.

Adapted from @gkurttech's *How to unslop your UI, Part 1*.
