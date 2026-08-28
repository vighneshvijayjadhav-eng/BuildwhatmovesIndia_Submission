# Parivahan Guided Mode — Codex Skill

## Purpose

Use this skill whenever working on the Parivahan Guided Mode hackathon prototype. It provides the project's specialized product, UX, visual, and implementation methodology.

The skill complements `AGENTS.md`:

- `AGENTS.md` = what the product must contain and the non-negotiable constraints.
- This skill = how to reason about, design, implement, and review that product.

Read `AGENTS.md` first and treat it as the source of truth when requirements overlap.

## 1. Product principle

Build a **credible modern public-service prototype**, not a generic SaaS dashboard and not a copy of the official Parivahan website.

The central idea is:

> Keep the public-service journey familiar. Make it easier to understand. Add Guided Mode when the citizen needs help.

The primary end-to-end workflow is licence renewal. The hero innovation is Guided Mode.

Do not expand scope merely to increase the number of screens. Prefer one polished, connected journey over many shallow pages.

## 2. Guided Mode is not a chatbot

Treat Guided Mode as an **interactive contextual layer over the existing interface**.

It must not become:
- a chat window
- a generic LLM assistant
- a floating AI conversation
- an autonomous agent that makes consequential decisions for the citizen
- a replacement for the underlying service UI

### Interaction model

**Idle:**
- Small guide figure in the bottom-right corner.
- Quiet and discoverable, not attention-seeking.

**Entry:**
- Clicking the figure opens a small side panel.
- Briefly explain what Guided Mode does.
- Ask what task the citizen wants to complete.

**Activation:**
- After task selection, close the side panel.
- Move to a compact active indicator in the top-right.
- The indicator should communicate that guidance is active, without looking like recording software or surveillance.
- Clicking it exposes Stop/Cancel.

**Guidance:**
- Do not modify the underlying page layout.
- Identify the next actionable target.
- Lift the target slightly using elevation and a restrained shadow/glow appropriate to the current theme.
- De-emphasize irrelevant page content with a very low-intensity visual treatment.
- Show a translucent, modern instruction panel near the relevant area.
- Explain what the citizen should do and, when useful, why the step matters.
- Move to the next target only after the appropriate user action/state change.

**Multiple-choice situations:**
- Highlight the relevant options.
- Explain what information the citizen should use to choose.
- Present alternatives when necessary.
- Do not silently make consequential choices for the citizen.

**Completion:**
- Give a restrained completion acknowledgement.
- Return Guided Mode to its idle state or make re-entry obvious.

## 3. Guided Mode implementation philosophy

Prefer a **deterministic workflow/state machine** over an LLM-driven interaction model for the demo.

A useful conceptual model is:

```text
Task
  → Workflow definition
  → Step
  → Target selector
  → Instruction
  → Expected interaction/state
  → Validation
  → Next step
```

Keep workflow definitions separate from rendering code.

Example conceptual data:

```ts
{
  task: "renew-licence",
  steps: [
    {
      id: "verify-licence",
      target: "[data-guide='licence-number']",
      instruction: "Enter your current driving licence number.",
      reason: "We use this to find the licence record you want to renew.",
      waitFor: "verified"
    }
  ]
}
```

Use stable semantic selectors such as `data-guide` attributes rather than brittle DOM positions.

The guide should be able to survive responsive layout changes wherever practical.

## 4. UX4G and GIGW — use as principles, not a skin

Use UX4G/GIGW to inform:
- accessibility
- semantic component behaviour
- form conventions
- government/public-service interaction patterns
- responsive behaviour
- keyboard behaviour
- spacing discipline
- error and validation patterns

Do **not** make the interface look like an untouched UX4G component library.

Do not simply paste default UX4G components into the product and keep their default:
- colours
- typography
- radii
- shadows
- card treatment
- layouts

Instead:

**UX4G/GIGW discipline underneath + original prototype visual language on top.**

If using UX4G components or compatible primitives, style and compose them intentionally within the project's own design tokens.

## 5. Visual direction — Warm Civic Modernism

The visual language should be:
- warm
- trustworthy
- contemporary
- accessible
- human
- distinctly Indian in restrained ways
- appropriate for a public-service product

It should not feel like:
- a hospital portal
- a sterile enterprise dashboard
- a fintech app
- a futuristic AI product
- a Dribbble concept detached from real service needs

### Use
- warm neutral backgrounds
- institutional navy/blue as an anchor
- controlled accent colours
- strong typography hierarchy
- subtle depth
- editorial composition
- intentional asymmetry where useful
- real-world Indian road/city imagery where imagery adds value
- restrained Indian cultural references
- purposeful motion
- clear functional grouping

### Avoid
- excessive glassmorphism
- purple/blue AI gradients everywhere
- gradient blobs
- floating pills everywhere
- excessive rounded cards
- glowing borders
- excessive shadows
- abstract 3D blobs as decoration
- generic AI assistant imagery
- overuse of the Indian tricolour
- childish illustrations
- overly symmetrical card grids

The design should look **human-designed rather than AI-generated**.

## 6. Colour and theme behaviour

Use the palette in `AGENTS.md` as a starting point, not a rigid prescription.

The visual hierarchy should remain functional in both light and dark contexts if dark mode is implemented.

Guided Mode target treatment should adapt to the theme:
- light theme → restrained shadow/elevation and subtle highlight
- dark theme → restrained glow/elevation without neon effects

Never rely on colour alone to communicate the selected target or status.

## 7. Government identity constraint

This is a fictional hackathon prototype inspired by the Parivahan use case.

Never use or imitate:
- Government of India emblem
- Ashoka/Lion Capital
- official Parivahan/Sarathi logos
- ministry seals
- official government insignia
- official authentication marks
- real government QR codes

Do not create near-identical substitutes.

Use a distinct fictional project identity and make the prototype status clear with a small visible treatment such as:

> Concept Prototype · Independent prototype — not an official Government of India website.

Do not make the disclaimer dominate the UI.

All accounts, licence data, applications, documents, payments, and service results are mock/demo data.

## 8. Citizen-first interaction rules

For every screen ask:

1. What is the citizen trying to accomplish?
2. What decision do they need to make now?
3. What information do they need to make that decision?
4. What is the next action?
5. What happens if they make a mistake?

Prefer task language over departmental language.

For example:
- Prefer “Renew my driving licence” over “DL Services — Replace of DL/Others”.
- Prefer “Check your application” over “Application Status Module”.
- Prefer “Upload your document” over unexplained technical terminology.

## 9. Forms and validation

Forms should:
- have explicit labels
- show examples where useful
- validate close to the point of error
- explain how to recover
- preserve user input where possible
- avoid unexplained error codes
- distinguish required from optional fields
- use realistic government-service terminology without reproducing legacy clutter

Do not ask for information the prototype does not need.

## 10. Document compressor UX

The automatic compressor is a **supporting service-recovery feature**, not the hero innovation.

Use this flow:

```text
Select file
→ Validate file type/size
→ If oversized, explain the requirement
→ Offer/trigger compression
→ Show progress
→ Show before/after size
→ Let user confirm
→ Continue
```

Never silently modify the document.

Example demo state:

`820 KB → 438 KB`

Prefer browser-side processing where appropriate. Never upload citizen documents to an external compression service for this prototype.

If true compression is not necessary for the demo, deterministic local/mock processing is acceptable, but the interaction must communicate the intended product behaviour honestly.

## 11. Payment and recovery UX

Payment is mocked.

The demo should communicate:
- fee breakdown
- total amount
- payment method
- processing state
- duplicate-payment recovery
- reference number
- refund/status state
- safe next action

Never imply a real transaction occurred.

## 12. Architecture and code quality

Prefer a modular architecture. Keep:
- workflow definitions separate from UI
- mock services separate from presentation
- design tokens centralized
- shared components reusable
- feature logic close to its feature
- state coherent across connected pages

Avoid:
- one giant page component
- duplicated mock data
- magic DOM selectors
- hard-coded workflow state scattered across event handlers
- unnecessary backend complexity for a frontend demo

Let Codex choose exact libraries and implementation details after inspecting the repository.

## 13. Accessibility quality bar

Target WCAG 2.1 AA principles:
- semantic HTML
- keyboard navigation
- visible focus states
- sufficient contrast
- labels associated with controls
- accessible error messages
- no colour-only communication
- reduced-motion support
- readable overlay text
- clear Guided Mode stop/cancel
- no interaction traps

Guided Mode's visual de-emphasis must never make important content unreadable or inaccessible.

## 14. Responsive behaviour

Design from real citizen contexts, not only a desktop showcase.

Guided Mode should adapt to smaller screens without blocking the primary task. The guide panel and active indicator must remain discoverable and dismissible.

Do not let overlays cover the field or button the citizen is supposed to interact with.

## 15. Performance and implementation restraint

The hackathon demo should load quickly and feel responsive.

Prefer:
- local/mock data
- lightweight dependencies
- lazy loading where useful
- optimized imagery
- CSS transitions over unnecessary animation libraries
- browser-native APIs where appropriate

Do not introduce infrastructure merely to make the architecture look sophisticated.

## 16. Demo-first prioritization

P0:
1. Home
2. Renewal journey
3. Guided Mode
4. Document upload + compressor
5. Payment + recovery
6. Confirmation
7. Application Status

P1:
- Search
- Continue Application
- Service directory
- Mock state persistence

P2:
- Other service skeletons
- Appointment pages
- LL test pages
- Utility/recovery pages

Polish P0 before expanding P2.

## 17. Review checklist before declaring work complete

### Product
- Does the renewal journey work from start to finish?
- Does Application Status reflect the same mock application state?
- Does Continue Application return to the correct step?
- Are payment and document recovery states understandable?

### Guided Mode
- Does it feel like an overlay, not a chat app?
- Does it leave the underlying page intact?
- Can the user stop/cancel it?
- Does it explain why/what when appropriate?
- Does it avoid making consequential choices for the user?
- Does it work across the key renewal steps?

### Visual
- Does it feel warm rather than sterile?
- Does it feel Indian without becoming decorative or tricolour-heavy?
- Does it avoid generic AI aesthetics?
- Does it have its own visual identity rather than looking like raw UX4G?
- Is the prototype status obvious?
- Are official government marks absent?

### Accessibility
- Can the main journey be completed by keyboard?
- Are focus states visible?
- Are labels and errors accessible?
- Is contrast sufficient?
- Is Guided Mode dismissible and non-blocking?

### Hackathon
- Is everything mocked?
- Is the citizen experience the centre of the demo?
- Can the hero innovation be understood quickly?
- Is the prototype suitable for a short recorded demo?

## 18. Working style for Codex

Before implementing a substantial change:
1. Inspect the existing repository and current implementation.
2. Read `AGENTS.md` and this skill.
3. Identify the smallest useful change that advances a P0 requirement.
4. Preserve working functionality.
5. Reuse existing project patterns where they are good.
6. Avoid introducing dependencies without a clear reason.
7. Run relevant checks/build/tests after changes.
8. Review the result against the product and visual principles above.

Do not over-engineer. Do not redesign unrelated working areas merely because they could be prettier.
