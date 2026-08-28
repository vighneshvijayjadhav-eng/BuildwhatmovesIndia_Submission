# Parivahan Guided Mode (Raah Sathi)

Welcome to the **Parivahan Guided Mode** (Raah Sathi) project! This is a complete citizen-facing hackathon web concept inspired by driving-service journeys. It is designed to provide a deterministic, guided user experience for complex civic processes (like driving licence renewal).

## 🚀 Concept & Features

This project showcases a "Guided Mode" overlay that helps citizens navigate government forms step-by-step. It uses fictional data and mock states for payments, documents, and application status.

- **Connected driving-licence renewal journey**
- **Deterministic Guided Mode overlay**: A custom engine that observes stable targets and state in the UI to guide the user.
- **Mock Services**: Mock medical branch, document compression recovery, payment recovery, confirmation, and application status.
- **Supporting Pages**: Service directory, search, resume state, help, accessibility, and preview service pages.
- **Warm Civic Modernism**: A clean, accessible, and friendly design system.

> **Note:** This is an independent prototype and contains no official government branding.

## 📸 Screenshots

### Home Page
![Home Page](parivahan/assets/screenshot-home.png)

### Services Directory
![Services Directory](parivahan/assets/screenshot-services.png)

### Guided Mode (Licence Renewal)
![Guided Mode](parivahan/assets/screenshot-guided-mode.png)

## 🛠️ Architecture

The project is built with **React** and **Vite**, utilizing **React Router** for navigation. 
The architecture separates concerns into:
- **App Shell**: Routing and providers.
- **Features**: Dedicated domains like `guided-mode`, `renewal`, `services`, and `application-status`.
- **Guided Mode Engine**: A dedicated overlay system that does not replace page controls, but observes and guides the user through the existing form.
- **Mock Service Layer**: Local mock data to keep the prototype fast without needing a real backend.

## 💻 Run Locally

To run the project locally, clone the repository and run the following commands:

```bash
cd parivahan
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.
