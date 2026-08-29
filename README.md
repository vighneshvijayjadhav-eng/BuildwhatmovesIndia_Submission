# 🚦 Parivahan NextGen

<div align="center">

  <p><b>Reimagining India's National Transport Portal for 1.4 Billion Citizens.</b></p>
  <p>
    <a href="https://parivahan-orcin.vercel.app/"><b>🌐 Live Deployment</b></a> •
  </p>
</div>

---

## 📌 Problem Statement
The legacy **Parivahan Sewa** portal handles millions of essential citizen requests daily (Learner's Licences, DL renewals, address changes, and challans). However, users encounter systemic UX friction:
1. **Opaque Multi-Step Bureaucracy:** Confusing requirements lead to high form drop-off rates.
2. **Document Upload Rejections:** Citizens fail form submissions due to strict `< 200 KB` file constraints.
3. **Desktop-Centric Interface:** Difficult to navigate in mobile or roadside contexts.
4. **Session Loss:** Inability to easily save and resume lengthy applications across state boundaries.

---

## 🌟 Key Features

### 🤖 1. AI-Driven Guided Mode
* An interactive, conversational assistant (`GuidedModeEngine`) that walks citizens step-by-step through procedures like driving licence renewal.
* Verifies prerequisites before triggering official workflows.

### 📋 2. Streamlined 5-Step Learner's Licence Wizard
* **Step 1: Demographics** – Frictionless personal detail input with instant validation.
* **Step 2: Address Verification** – Clear segregation between permanent and current addresses.
* **Step 3: Medical Self-Declaration** – Form 1 physical fitness questionnaire.
* **Step 4: Smart Document Upload** – Integrated with **client-side compression** to prevent upload failures.
* **Step 5: Integrated Mock Payment** – Instant receipt generation and reference tracking.

### ⚡ 3. Client-Side Document Compressor
* Automatically downscales and compresses identity proofs and signatures before upload, preventing server-side rejections.

### 💾 4. Progress Recovery (`Resume Application`)
* State-backed local persistence (`ApplicationProvider` & `storage.js`) allows citizens to save progress and resume incomplete forms anytime.



## 🏗️ Architecture & Project Structure

```text
parivahan/
├── .agents/skills/            # Agentic skill manifests for guided workflows
├── assets/                    # Project screenshots & brand assets
├── src/
│   ├── app/                   # App routes, layout, and global providers
│   ├── components/            # Reusable UI primitives, headers, footers
│   ├── data/                  # Workflow schemas, mock data, and state lists
│   ├── features/
│   │   ├── application-status # Live reference tracking
│   │   ├── auth/              # Mock e-KYC & authentication flows
│   │   ├── guided-mode/       # Agentic guided interaction engine
│   │   ├── renewal/           # Driving Licence renewal sub-app
│   │   └── services/          # Learner's Licence wizard & directory
│   ├── services/mock/         # Client-side document compressor & payments
│   └── styles/                # CSS design tokens & responsive modules



## 🛠️ Tech Stack

* **Framework:** React 18
* **Bundler & Tooling:** Vite
* **Styling:** Modular CSS with custom Design Tokens (`tokens.css`, `features.css`)
* **State Management:** React Context API (`ApplicationProvider`, `GuidedModeProvider`)
* **Hosting:** Vercel Edge Network

## 🚀 Getting Started

### Prerequisites

* **Node.js:** v18.0.0 or higher
* **npm** or **pnpm**

### Installation

1. **Clone the repository:**
```bash
git clone [https://github.com/vighneshvijayjadhav-eng/copyrepo.git](https://github.com/vighneshvijayjadhav-eng/copyrepo.git)
cd copyrepo/parivahan


2. **Install dependencies:**
```bash
npm install


3. **Start the local development server:**
```bash
npm run dev


4. **Build for production:**
```bash
npm run build


## 🏆 Submission Context

Built for the **Build What Moves India** Hackathon to modernize public digital infrastructure through accessible UI design, client-side resilience, and guided automation.
