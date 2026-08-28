# AGENTS.md — Parivahan Guided Mode

## Mission
Build a credible next-generation public-service prototype inspired by the Parivahan/Sarathi user journey. This is a focused redesign and innovation demo, not a rewrite of the government backend.

The hero innovation is **Guided Mode**: a deterministic, contextual overlay that guides a citizen through the service UI. It is **not a chatbot** and must not replace the underlying website.

The prototype should feel like a plausible future Indian public-service product: trustworthy, warm, modern, accessible, and distinctly Indian without becoming decorative or childish.

## 0. Hackathon constraints — non-negotiable

The project is being built for the **Build for India Hackathon**. The supplied hackathon brief is the source of truth for the competition constraints.

Key requirements:
- Build a citizen-facing proof of concept; admin panels are not the focus.
- Prioritize innovative ideas, fresh interfaces, accessibility, and citizen impact over invisible backend complexity.
- The project must meaningfully use Codex or an OpenAI model during development/build.
- The final project must be accessible through a live public browser link; it is a web project, not a mobile-app submission.
- **Mock everything:** do not connect to live government APIs, real government databases, real user data, real credentials, or production payment systems.
- Submission includes a public live link with mock credentials, a maximum 2-minute video, a concise text summary under 250 words, and partner details where applicable.

The supplied brief states that the first minute of the video should demonstrate the project as a citizen and the second minute should explain technical choices and how it was built. fileciteturn20file0L21-L27

The brief also states that the core judging emphasis is the citizen experience, simplicity/novelty, fresh interfaces, and accessibility. fileciteturn20file0L3-L8

### Competition dates from the supplied brief
- Round 1 closes: **August 28, 2026, 8:00 PM IST**
- Top 250 announced: September 1, 2026
- Mentorship: September 1–7, 2026
- Round 2 closes: September 7, 2026
- Top 10 announced: September 8–12, 2026
- Finale: September 12, 2026

These dates are from the supplied hackathon brief and should be treated as project-planning context. fileciteturn20file0L31-L37

## 0.1 Branding, government identity and legal/safety presentation — non-negotiable

**This is a fictional/prototype interface inspired by a government service. It must NOT be mistaken for the actual Government of India, Parivahan, or Sarathi website.**

Do **not** use:
- Government of India emblem / State Emblem of India
- Ashoka Lion Capital or other official state emblems
- official Government of India ministry logos
- official Parivahan/Sarathi logos or marks
- official department seals
- official government insignia
- real government authentication badges
- real government QR codes
- official-looking certificates or credentials
- copied official branding that could imply government affiliation

Do not recreate official logos by tracing, simplifying, recolouring, or making near-identical substitutes.

### The prototype must look fictional at first glance
Use a **clearly fictional project identity** rather than trying to imitate the real government site.

Create a distinct product/brand identity for the prototype, while communicating that it is inspired by the Parivahan use case. The exact name/wordmark can be chosen by the design agent, but it must not imply that the product is the official Parivahan service.

Recommended visible treatment:
- a small but persistent **“Concept Prototype” / “Hackathon Prototype”** label
- an explicit notice such as **“Independent prototype — not an official Government of India website.”**
- fictional wordmark/iconography
- no official government seal in the header

The disclaimer should be noticeable and readable, but it should not dominate the design.

### Do not make the disclaimer visually annoying
A small top notice, footer notice, or clearly accessible prototype badge is sufficient, provided it is visible without opening a hidden menu. Do not use fake “Government of India” language to make the prototype look more authoritative.

### No real-world service impersonation
All login, identity verification, payment, application numbers, licence details, documents, and status records must be clearly mocked. Use obviously synthetic demo data where possible.

This constraint is especially important because the hackathon brief explicitly requires all backend behaviour, accounts, credentials, and government integrations to be mocked. fileciteturn20file0L12-L16

---

## 1. Product scope and demo priorities

### Primary working feature #1 — Licence renewal journey
The main end-to-end citizen journey is:

**Home → Manage My Licence → Renew Driving Licence → Verify → Details → Conditional Medical → Documents → Payment → Confirmation → Track Status**

This journey must be genuinely clickable and demonstrable with mock data.

### Primary working feature #2 — Guided Mode
Guided Mode must work across the renewal journey as a contextual overlay. It should demonstrate task selection, step-by-step targeting, field/choice explanations, validation-aware progression, conditional branching, and stop/cancel behaviour.

### Supporting working features
- Service search / task discovery
- Quick-action navigation
- Continue/resume application
- Application status timeline
- Mock document upload
- Automatic document compression demo
- File-size validation/recovery
- Mock fee calculation
- Mock payment
- Duplicate-payment detection state
- Refund-status state
- Confirmation/receipt state
- Responsive navigation
- Accessibility states

### Skeleton/preview features
- New Learner Licence
- New Driving Licence
- Duplicate Licence
- Change Address
- Name Correction
- International Driving Permit
- Add Vehicle Class
- Appointment booking
- Learner Licence test/tutorial
- Online LL test
- Payment status
- Print forms
- DL extract
- Mobile-number update
- Service withdrawal
- Find authorised doctor

The demo should be deep, not wide. Do not build 20 shallow fake workflows when one complete workflow plus Guided Mode demonstrates the concept better.

## 2. Site map / information architecture

```text
HOME /
│
├── SERVICES /services
│   ├── NEW LICENCE
│   │   ├── Learner Licence /services/learner-licence
│   │   └── Driving Licence /services/driving-licence
│   ├── MANAGE MY LICENCE
│   │   ├── Renew Licence ★ PRIMARY MVP
│   │   ├── Duplicate Licence
│   │   ├── Change Address
│   │   ├── Name Correction
│   │   ├── International Driving Permit
│   │   └── Add Vehicle Class
│   ├── TESTS & APPOINTMENTS
│   │   ├── Book Appointment
│   │   ├── LL Test Tutorial
│   │   └── Online LL Test
│   ├── PAYMENTS & DOCUMENTS
│   │   ├── Upload Documents
│   │   ├── Fee Payment
│   │   ├── Check Payment Status
│   │   └── Print Forms
│   └── TRACK & RECOVER
│       ├── Application Status ★ SUPPORTING MVP
│       ├── Resume Application
│       ├── DL Extract
│       ├── Mobile Number Update
│       └── Service Withdrawal
│
├── RENEW LICENCE /renew
│   ├── Verify Licence
│   ├── Confirm Details
│   ├── Medical Requirement (conditional)
│   ├── Documents
│   ├── Payment
│   ├── Confirmation
│   └── Track Status
│
├── APPLICATION STATUS /status
├── APPOINTMENTS /appointments (skeleton)
├── HELP /help
└── ACCESSIBILITY /accessibility
```

Do not expose legacy `.do` URLs as the user-facing architecture. The supplied Sarathi `.do` sitemap is research context for service coverage, not the target frontend routing model.

## 3. Page-by-page feature matrix

### Home
Purpose: help the citizen identify a task quickly.

Include fictional project identity, prototype notice, primary navigation, the “Driving services, made simpler.” hero, task/service search, quick actions, service-category cards, Continue Application recovery card, progress preview, important information, Guided Mode entry, and footer.

Working interactions: search navigation, Renewal navigation, Track Application, Continue Application, Guided Mode onboarding.

### Services / Service Directory
Include search/filter, five major categories, service cards, recommended/common actions, and task-based grouping. Renewal opens the primary MVP; other services may be skeletons.

### Manage My Licence
Include Renewal, Duplicate, Address Change, Name Correction, IDP, Add Vehicle Class, descriptions/eligibility hints, and Guided Mode entry. Renewal starts the complete journey.

### Renewal — Verify
Licence number, DOB, examples, validation/error states, verify action, synthetic/demo-data reassurance, progress and Guided Mode target. Valid mock data proceeds; invalid data produces useful validation.

### Renewal — Confirm Details
Name, licence number, DOB, address summary, licence classes, existing licence details, controlled correction state, confirmation and progress. Guided Mode explains why details must be checked.

### Renewal — Conditional Medical
Explain whether Form 1A/medical documentation is required and why. Show required/not-required state, Find Doctor when needed, and Continue. Use mock branching; do not provide medical advice.

### Renewal — Documents
Document requirements, upload, file constraints, uploaded states, preview/name/size, remove/replace, Continue and progress.

#### Automatic File Compressor
Required working demo:

```text
Selected file → Size validation → Oversized → Explain requirement
→ Compress automatically → Progress → Compressed result
→ User confirms → Continue
```

Example: `820 KB → 438 KB`.

Never silently alter a file. Show before/after size, progress, success/failure, retry/remove. Use browser-side compression only if appropriate; otherwise deterministic mock processing. Never send user documents to external services. The compressor is a service-recovery feature, not the hero innovation.

### Renewal — Payment Review
Service, fee breakdown, applicable charges, total, payment methods, confirmation, Pay and progress. Mock payment only. Guided Mode explains the fee/payment action.

### Payment Recovery / Duplicate Payment
Processing state, duplicate-payment detection, explanation, reference number, refund status, retry/check-status, safe continuation. Allow the demo to trigger this state intentionally. No real gateway.

### Confirmation
Success, reference number, submitted service, mock date/time, receipt/print, expected next step, Track Application and Home. Track must open the corresponding mock application status.

### Application Status
Application number, service, current status, progress timeline, completed/current/upcoming stages, last updated, next action and help. Reflect the mock renewal state and remain connected to confirmation/home. Guided Mode may explain the status without being intrusive.

### Resume Application
Application/reference number, mock verification, saved stage, Continue and Start Over. Continue must return to the correct renewal step with consistent progress.

### Skeleton service pages
Create consistent previews for Learner Licence, Driving Licence, Duplicate, Address Change, Name Correction, IDP, Add Vehicle Class, Appointments, LL Tutorial, Online LL Test, Payment Status, Print Forms, DL Extract, Mobile Number Update, Service Withdrawal and Find Doctor. Each needs title, purpose, basic requirements, CTA, approximate process, and non-production/prototype treatment where needed.

## 4. Connections between pages

The prototype must feel like one connected system, not a set of screenshots.

```text
HOME
  ├── Manage My Licence → Renew Licence
  │      → Verify → Details → Medical? → Documents → Payment
  │      → Success → Confirmation → Application Status
  │      → Payment Recovery when payment state requires it
  ├── Track Application → Application Status
  └── Continue Application → Saved Renewal Step
```

Guided Mode persists through the core renewal journey and its workflow state should remain coherent between connected pages.

## 5. Guided Mode feature checklist

Demonstrate: idle guide figure, intro/task-selection panel, task selection, active top-right indicator, stop/cancel, target highlighting, elevated target, theme-appropriate shadow/glow, low-intensity background de-emphasis, contextual instruction panel, changing instructions, field guidance, choice guidance, conditional-branch explanation, validation-aware advancement, next-step transitions, completion, graceful cancellation, and restart/re-entry.

The guide must never take away user agency.

## 6. Supporting UX features

### Search
Task-oriented queries such as “renew my licence”, “check my application”, “book a test”. Static/local search is sufficient.

### Progress
Clear service journey indicator showing current, completed and upcoming stages without gamification.

### Error recovery
Every error should explain what happened, what to do, and how to recover.

### Save/resume
Maintain coherent mock application state.

### Language/accessibility
Provide restrained language/accessibility entry points. Full multilingual content is optional for the demo.

## 7. Data and state model

Maintain coherent mock state for:

```text
User: licenceNumber, dateOfBirth, name, address, licenceClasses
Application: id, service, currentStep, status, medicalRequired, documents[], fee, paymentStatus, refundStatus, createdAt, updatedAt
GuidedMode: active, selectedTask, currentStep, paused/cancelled
Document: name, type, originalSize, compressedSize, status
```

Do not scatter duplicate mock data across components.

## 8. Ideal 3–5 minute hackathon demo

The competition submission has a maximum 2-minute video, so the product should support a compressed presentation path as well as a longer live walkthrough. The supplied brief requires the first minute to demonstrate the project as a citizen and the second minute to explain technical choices/build process. fileciteturn20file0L21-L27

Recommended compressed demo:
1. Home
2. Click Guided Mode
3. Select “Renew my driving licence”
4. Guide begins at Verify
5. Enter mock licence number/DOB
6. Confirm details
7. Demonstrate conditional medical branch
8. Upload oversized document
9. Show automatic compression/recovery
10. Continue to payment
11. Trigger duplicate-payment recovery
12. Resolve mock payment/refund status
13. Show confirmation
14. Open Application Status
15. Show complete timeline

The first visible moments should communicate the problem and innovation without requiring a long explanation.

## 9. Innovation hierarchy

### Hero innovation
**Guided Mode — a non-chat, deterministic overlay that teaches the citizen how to complete a government transaction directly on the actual service interface.**

### Supporting innovations
- Automatic client-side/mock document compression and recovery
- Task-oriented service architecture
- Conditional, explainable workflow branches
- Persistent application progress/resume
- Clear payment recovery
- Contextual, non-intrusive assistance

## 10. Visual/product direction — Warm Civic Modernism

The site should be government-trustworthy, warm, contemporary, accessible, and distinctly Indian in restrained ways.

Avoid hospital aesthetic, sterile SaaS, fintech, futuristic AI dashboard, excessive glassmorphism, excessive tricolour, or cartoon government imagery.

Use the supplied visual reference as structural inspiration, then improve it with richer colour, warmer neutral surfaces, contemporary typography, expressive Indian road/city imagery, subtle spatial depth, and restrained cultural motifs.

### UX4G / GIGW usage — important

**Use UX4G and GIGW as a design and accessibility reference, not as the visual identity of the product.**

Do **not** simply drop stock UX4G components into the pages and leave their default styling intact. The result must not look like a UX4G component showcase, a generic government template, or an AI-generated design system.

Use UX4G to inform:
- accessibility patterns
- semantic/component behaviour
- form conventions
- government-service usability patterns
- spacing/interaction discipline where appropriate
- responsive and keyboard-accessible behaviour

Then create a **custom Parivahan-inspired visual layer** around those principles:
- custom design tokens
- custom typography hierarchy
- custom card shapes and elevation
- custom icon treatment
- custom illustrations/imagery
- warm neutral surfaces
- restrained Indian visual motifs
- natural, human visual rhythm
- distinctive but credible service states

Components may be built from UX4G-compatible patterns or primitives where useful, but their appearance should be intentionally adapted to this product. Do not preserve default component-library colours, radii, shadows, typography, or layouts merely because they are available.

The goal is:

**UX4G discipline underneath + original prototype personality on top.**

### Avoid an “AI-generated” visual feel

Do not overuse:
- gradient blobs
- purple/blue AI gradients
- glassmorphism
- floating pills everywhere
- excessive rounded cards
- glowing borders
- excessive shadows
- abstract 3D blobs
- generic AI assistant imagery
- perfectly symmetrical card grids with no content hierarchy

The interface should feel **designed by a human product team for citizens**, not generated from a generic AI UI prompt.

Prefer:
- intentional asymmetry where useful
- editorial hierarchy
- natural spacing variation
- tactile but restrained surfaces
- clear functional grouping
- real-world Indian imagery where imagery is useful
- subtle material depth
- purposeful animation
- strong typography
- familiar public-service conventions refined for modern use

### Starting colour direction

```css
--navy: #102A5E;
--blue: #155EEF;
--blue-soft: #EAF2FF;
--indigo: #4F46C8;
--saffron: #F59E0B;
--coral: #E85D5D;
--green: #169B62;
--cream: #FFF9F0;
--warm-bg: #F7F4EE;
--surface: #FFFFFF;
--text: #172033;
--muted: #667085;
--border: #D9DEE8;
```

Treat this as a starting direction, not a rigid palette. Navy/blue remains the institutional anchor. Saffron/green/coral are accents, not a permanent tricolour treatment. Warm neutrals prevent a sterile feeling.

Let the implementation/design agent refine exact shades, typography, components, imagery and spacing after inspecting the project.

## 11. Guided Mode visual behaviour

### Idle
Bottom-right small guide figure.

### On click
Small side panel explaining Guided Mode and asking for the task.

### After task selection
Panel closes. Active indicator moves to top-right.

### During guidance
- Highlight target
- Slightly lift target
- Shadow/glow according to light/dark context
- Low-intensity de-emphasis of irrelevant content
- Small translucent modern instruction panel
- Explain why/what/how where useful

The overlay must not redesign or replace the underlying page. It should guide interaction with the existing page.

### Multiple choices
Highlight relevant options and explain the basis for choosing. Do not choose consequential options for the citizen.

### When finished
Provide subtle completion acknowledgement and return the guide to an available/inactive state.

## 12. Technical implementation guidance

If there is no established conflicting stack, React + Vite is preferred.

Suggested conceptual structure:

```text
src/
  components/
  features/
    guided-mode/
    renewal/
    services/
    documents/
    payments/
    application-status/
  data/
    workflows/
    services/
    mock/
  services/
    mock/
  styles/
  utils/
```

Keep workflow definitions separate from UI. Keep mock services separate from presentation. Keep design tokens centralized. Do not build one giant component.

Let Codex choose exact libraries, component architecture, animation implementation, routing approach and other implementation details after inspecting the repository.

## 13. Accessibility and public-service discipline

Target WCAG 2.1 AA principles:
- semantic HTML
- keyboard navigation
- visible focus states
- labels above inputs
- accessible validation/error messages
- sufficient contrast
- reduced-motion support
- no reliance on colour alone
- clear stop/cancel for Guided Mode
- no interaction trap
- readable instruction overlays

The interface should remain credible as a public-service prototype: explicit labels, clear requirements, predictable navigation, understandable errors, transparent fees, and citizen-controlled decisions.

## 14. Execution priority

### P0 — Must work
1. Home
2. Manage My Licence
3. Renewal journey
4. Guided Mode
5. Documents + compressor demo
6. Payment + recovery demo
7. Confirmation
8. Application Status

### P1 — Must connect
9. Search
10. Continue Application
11. Service directory
12. Guided Mode task selection
13. Mock state persistence across renewal/status

### P2 — Skeleton
14. Other service pages/cards
15. Appointment pages
16. LL test pages
17. Utility/recovery pages

Do not spend significant effort making P2 services fully functional before P0 is polished and demonstrable.

## 15. Quality bar

The finished prototype should communicate:

> **Keep the public-service journey familiar. Make it easier to understand. Add Guided Mode when the citizen needs help.**

The visual design should look plausible as a modern Indian public-service concept while being unmistakably a fictional prototype. The interaction model should provide the innovation.

The core demo must feel like one connected product, not a collection of screens.

Do not optimize for Dribbble-style novelty at the expense of trust, clarity, accessibility, realistic service behaviour, or usability.

Use professional design judgment to fill unspecified details. Do not over-constrain implementation.
