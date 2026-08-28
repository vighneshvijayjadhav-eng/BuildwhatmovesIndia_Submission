# Architecture Correction Brief — Read Before Further Implementation

## Why this file exists

The first implementation pass is visually ambitious, but the code structure is too monolithic for the product we are building. **Do not keep adding features to the current shape. Correct the foundation first.**

This is a guidance document for Codex. It does not require a blind rewrite. Preserve working behaviour where practical and refactor incrementally.

## Findings from commit `b11335bb8335d7ad7cba2a25096e0ab43f73f8ba`

### 1. `src/App.jsx` is doing too much

The current application puts routing, global application state, service definitions, Guided Mode state/copy, layout, navigation, renewal workflow, form screens, and supporting pages into one file. The file is roughly 29 KB and contains the product's primary implementation.

This is the biggest architectural problem.

**Correct direction:** split by responsibility and feature. Do not simply split every tiny JSX fragment into a file; extract meaningful product boundaries.

Recommended shape:

```text
src/
  app/
    App.jsx
    routes.js
    providers/
  components/
    ui/
    layout/
    feedback/
  features/
    guided-mode/
      GuidedMode.jsx
      GuidedModeLauncher.jsx
      GuidedModeOverlay.jsx
      GuidedModeIndicator.jsx
      guidedModeMachine.js
      workflows/
        renewLicence.js
    renewal/
      pages/
      components/
      renewalMachine.js
      renewalSelectors.js
    services/
      ServiceDirectory.jsx
      serviceCatalog.js
    documents/
      DocumentUpload.jsx
      documentCompressor.js
    payments/
      PaymentReview.jsx
      paymentRecovery.js
    application-status/
      ApplicationStatus.jsx
  data/
    mockApplication.js
    mockServices.js
  lib/
    storage.js
  styles/
    tokens.css
    globals.css
```

The exact names are flexible. The separation of concerns is not.

### 2. Routing is hand-rolled inside `App.jsx`

The current code reads `window.location.pathname`, manually calls `history.pushState`, and switches pages through a nested conditional expression.

That is acceptable for a tiny throwaway prototype, but this project already has multiple connected routes and browser navigation requirements.

**Correct direction:** use a lightweight proper client-side router if the existing stack permits it. Keep route definitions separate from page components.

Do not build a complicated routing abstraction. We need predictable routes, browser back/forward support, and clean page boundaries.

### 3. Renewal state is mixed with UI orchestration

The current `app` object is maintained directly in `App.jsx`, and `setStep` changes both workflow state and status. Components receive several setters directly.

This will become brittle as conditional medical requirements, document states, payment recovery, and resume behaviour grow.

**Correct direction:** create a single renewal/application state model and explicit workflow transitions.

Conceptually:

```text
application state
      ↓
workflow transition
      ↓
next application state
      ↓
UI renders state
```

Keep business/workflow transitions out of presentational JSX wherever practical.

### 4. Guided Mode is currently coupled too tightly to `app.step`

The current Guided Mode copy is a flat `GUIDE_COPY` object keyed by renewal step. This is a start, but it is not enough for the actual innovation.

Guided Mode needs its own workflow model containing:

```text
Task
  → ordered guidance steps
  → target selector
  → instruction
  → reason/context
  → expected user interaction
  → completion condition
  → next step
```

It must be possible to add a second guided task later without rewriting the Guided Mode component.

**Critical:** Guided Mode should not know the internal implementation details of every renewal page. Pages expose stable semantic guide targets; Guided Mode consumes them.

Use attributes such as:

```html
<input data-guide-target="renew.licenceNumber" />
```

or an equivalent stable targeting mechanism.

Do not rely on brittle CSS positions, generated class names, or DOM indexes.

### 5. Guided Mode needs a real overlay engine

The intended product is not merely an instruction card rendered at the bottom/top of the screen.

The implementation should support:

- locating the active target
- measuring its bounding rectangle
- positioning the instruction panel intelligently
- keeping the target visible when scrolling
- target elevation/highlight
- low-intensity page de-emphasis
- responsive repositioning
- collision avoidance so the panel does not cover the target
- stop/cancel
- progression after the expected interaction

Do this with a small dedicated Guided Mode overlay system. Do not spread overlay calculations across every page.

A browser-native implementation using `getBoundingClientRect`, `ResizeObserver`, `MutationObserver` where justified, and scroll/resize listeners can be sufficient. Do not introduce a heavyweight tour library unless there is a compelling reason.

### 6. Do not let Guided Mode own the form

Guided Mode should **guide** the existing page.

It should not duplicate the form, create a parallel form, or replace page controls.

The citizen should interact with the underlying controls.

Guided Mode observes the relevant interaction/state and advances.

### 7. Mock data is currently embedded in the application shell

The demo application object and service catalogue currently live in `App.jsx`.

**Correct direction:** centralize mock data and mock service functions.

Use deterministic mock services such as:

```text
verifyLicence()
getApplication()
saveApplication()
compressDocument()
calculateFee()
startMockPayment()
getPaymentStatus()
getApplicationStatus()
```

These can all remain local/browser-side. The point is to separate data behaviour from UI, not to create an unnecessary backend.

### 8. `localStorage` persistence needs a boundary

Persisting the application to `localStorage` is reasonable for the demo, but persistence should be encapsulated behind a small storage utility.

Do not scatter direct `localStorage` calls throughout components.

Also initialise application state from persisted state when valid, rather than always creating a fresh application and then overwriting it.

### 9. The service directory should be data-driven

The current service catalogue is a reasonable start, but service routing is generated from display titles for skeleton pages.

Do not derive route identity from human-readable labels.

Use explicit service records:

```text
{
  id: 'renew-driving-licence',
  title: 'Renew driving licence',
  route: '/renew',
  status: 'mvp'
}
```

This avoids broken routes when copy changes.

### 10. Design system needs separation from feature CSS

The current stylesheet is a single large `styles.css` file.

This is acceptable for an initial visual exploration, but before further growth establish central design tokens and meaningful component/feature styles.

Recommended conceptual split:

```text
styles/
  tokens.css
  globals.css
  utilities.css
```

Then component/feature styles can live with their components if the chosen architecture supports it.

Do not turn this into a huge enterprise CSS architecture. The goal is maintainability and a single visual source of truth.

### 11. Keep the current visual direction; do not “fix” architecture by redesigning everything

The product direction is already defined as **Warm Civic Modernism**.

Do not respond to this architecture review by replacing the visual design with a generic component-library layout.

UX4G/GIGW remains a behavioural/accessibility reference, not the visual skin.

### 12. Avoid premature backend architecture

There is no need for a real Node/Python backend for this hackathon MVP.

The architecture should be clean enough that a backend could replace the mock service layer later, but the demo should remain fast and local.

Do not add authentication servers, databases, payment gateways, or government APIs.

## Target architecture

```text
                  ┌─────────────────────┐
                  │       App Shell     │
                  │ routing + providers │
                  └──────────┬──────────┘
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ▼               ▼                ▼
        Renewal          Services        Application
        Feature          Directory          Status
             │
             ▼
      Application State
             │
      ┌──────┼───────────┐
      ▼      ▼           ▼
 Documents Payments   Workflow
      │       │           │
      └───────┼───────────┘
              ▼
        Mock Service Layer

              ▲
              │ observes stable targets/state
              │
       ┌──────┴───────────┐
       │   Guided Mode    │
       │ workflow engine  │
       │ + overlay layer  │
       └──────────────────┘
```

## Refactor order

Do this in order; do not attempt a giant rewrite in one step.

### Phase 1 — Stabilise
- Confirm current build works.
- Add/confirm a proper router or clean route abstraction.
- Extract application/mock state from `App.jsx`.
- Extract service catalogue.
- Preserve current UI and interactions.

### Phase 2 — Renewal feature boundary
- Move renewal pages/components into `features/renewal`.
- Introduce explicit workflow transitions.
- Centralize application selectors/actions.
- Preserve the existing renewal journey.

### Phase 3 — Guided Mode foundation
- Extract Guided Mode into its own feature.
- Convert `GUIDE_COPY` into workflow definitions.
- Add semantic target registration/attributes.
- Implement target measurement and responsive overlay positioning.
- Make progression state explicit.

### Phase 4 — Supporting services
- Extract document compression into its own module.
- Extract payment/recovery mock service.
- Connect confirmation and application status to the same application state.

### Phase 5 — Polish and QA
- Accessibility audit.
- Keyboard interaction audit.
- Responsive Guided Mode audit.
- Demo-path QA.
- Remove dead code/imports.
- Build/test.

## What NOT to do

- Do not rewrite the entire project from scratch just because the first pass is monolithic.
- Do not create dozens of microscopic components with no independent responsibility.
- Do not introduce Redux/Zustand/etc. unless the actual state complexity justifies it.
- Do not add a backend merely for architectural appearance.
- Do not add an LLM/API to Guided Mode.
- Do not convert Guided Mode into a chat interface.
- Do not duplicate the renewal form inside the guide.
- Do not create separate fake data for each page.
- Do not derive routes from display strings.
- Do not keep adding skeleton pages while P0 architecture remains tangled.
- Do not replace the custom visual identity with raw UX4G components.

## Definition of done for the architecture correction

Codex should be able to answer “yes” to all of these:

- Can I add a new Guided Mode task without editing every page?
- Can I change the renewal workflow without rewriting the Guided Mode renderer?
- Can the same application state drive renewal, confirmation and status?
- Can mock APIs be replaced later without changing page components?
- Can a page expose a guide target without knowing how the overlay works?
- Can browser back/forward work predictably?
- Can the visual system be changed centrally?
- Can we test workflow logic without rendering the whole app?
- Is `App.jsx` an application shell rather than the entire product?

If not, continue refactoring before expanding scope.
