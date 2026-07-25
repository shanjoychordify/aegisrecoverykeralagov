# 🛡️ AegisRecovery — Web Platform for Substance Use Disorder (SUD) Crisis & Recovery Support

> **HIPAA-Aligned, Zero-Knowledge, Safe Digital Health Companion**
> *Providing instant 1-tap crisis triage, guardrailed AI support, caregiver portal, and cryptographic auditability for individuals navigating addiction recovery.*

---

## 🌟 Overview

**AegisRecovery** is a specialized, web-based digital recovery support platform designed to support individuals struggling with **Substance Use Disorder (SUD)** and opioid/substance crises. Built with a **privacy-first, zero-knowledge architecture**, AegisRecovery bridges the gap between acute crisis response and long-term relapse prevention without exposing sensitive Protected Health Information (PHI).

---

## 🚀 Key Web Platform Capabilities

### 🚨 1. Panic Tap & Crisis Triage
- **1-Tap Emergency Escalation**: Direct, high-visibility connections to **988 Suicide & Crisis Lifeline**, **SAMHSA National Helpline** (1-800-662-4357), **Veterans Crisis Line**, and **Poison Control**.
- **Interactive Escalation Flow**: Immediate step-by-step guidance for acute craving, severe withdrawal, relapse risk, or overdose distress.
- **Geolocated Resource Finder**: Instant lookup for nearby harm reduction clinics, syringe exchanges, and emergency care.

### 🤖 2. Guardrailed AI Peer Copilot
- **Gemini AI Integration**: Uses Google's `@google/genai` model with strict system prompts tailored for compassionate recovery support.
- **Deterministic Multi-Layer Guardrail Filter**: Automatically screens for medical diagnosis attempts, dosage advice, self-harm references, and illegal procurement tactics.
- **Safe Fallbacks**: Immediate redirection to 24/7 human crisis hotlines whenever high-risk triggers are detected.

### 🧘 3. Coping & Relapse Prevention Toolkit
- **Interactive Box Breathing Timer**: Visual guided breathing loops for physiological anxiety reduction during intense cravings.
- **5-4-3-2-1 Sensory Grounding**: Step-by-step cognitive exercise to anchor attention during panic or withdrawal.
- **Encrypted Relapse Prevention Plan**: Client-side encrypted storage for personal triggers, safe havens, and emergency contacts.

### 👥 4. Designated Caregiver Portal
- **Granular Patient Consent Controls**: Explicit toggle permissions for sharing relapse prevention plans or location alerts with trusted caregivers.
- **Encrypted Caregiver Communication**: Cryptographically signed status check-ins and emergency alert dispatches.

### 🔐 5. HIPAA & Privacy Center
- **Zero-Knowledge Encryption**: Uses Web Crypto API (`AES-GCM 256`) for client-side encryption before local storage.
- **Automated PHI Auto-Expiration**: Configurable 7-day automatic purge of transcript logs and local cache.
- **Cryptographic Audit Trail**: Immutable SHA-256 hashed log entries recording all consent changes and data purges.

### 🔑 6. User Authentication & Vault Lock
- **Role-Based Access Control**: Fast switching between **Patient Session**, **Designated Caregiver**, and **Clinician Auditor** modes.
- **PIN Passcode Guard**: Secure local passcode lock preventing unauthorized physical access to sensitive health notes.

---

## 🛠️ Architecture & Tech Stack

| Component | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18, TypeScript, Vite |
| **Styling & UI** | Tailwind CSS v4, Lucide React, Framer Motion |
| **Backend Server** | Node.js, Express (Port 3000) |
| **AI SDK** | `@google/genai` (Google Gemini API) |
| **Encryption & Hashing** | Web Crypto API (`SubtleCrypto` AES-GCM-256, SHA-256) |
| **Build & Bundle** | Vite (Client SPA) + esbuild (CJS Server) |

---

## 💻 Local Development Setup

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or bun

### 2. Environment Configuration
Create a `.env` or set environment variables:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
PORT=3000
```

### 3. Install Dependencies & Start Server
```bash
# Install dependencies
npm install

# Run development server (Express + Vite hot middleware on port 3000)
npm run dev
```

Open your browser at `http://localhost:3000`.

### 4. Production Build & Execution
```bash
# Compile Vite frontend & bundle server.ts to dist/server.cjs
npm run build

# Start production server
npm start
```

---

## 📦 How to Upload to GitHub & Deploy

### Exporting / Uploading to GitHub
1. In the **Google AI Studio Build** environment, click the **Settings / Export** menu in the top bar.
2. Select **Export to GitHub** (or **Download ZIP**).
3. If connecting to GitHub:
   - Authorize your GitHub account.
   - Choose or create a new repository name (e.g. `aegis-recovery-web`).
   - Click **Push / Create Repository** to commit all files including `README.md`, `package.json`, and source code.

Alternatively, via standard terminal:
```bash
git init
git add .
git commit -m "Initial commit: AegisRecovery web platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aegis-recovery-web.git
git push -u origin main
```

---

## 🚨 Emergency Disclaimer
*AegisRecovery is a digital peer-support tool and DOES NOT replace medical advice, emergency response, or acute clinical intervention. If you or someone you know is facing a life-threatening emergency, please dial **911** or contact the **988 Suicide & Crisis Lifeline** immediately.*
