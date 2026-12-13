# SafeExit — Human-Centered Digital Safety Platform

> **Tagline:** *“Your digital life. Your control. Your safety.”*  
> **Course:** Design Thinking — B.Tech Cyber Security  
> **Domain:** Cybersecurity & Human-Centered Privacy  
> **Target Audience:** Individuals detecting and removing digital abuse or covert surveillance from former partners, with tailored affordances for low-literacy and non-technical users.

---

## 1. Problem Statement & Motivation

After a breakup, separation, or divorce, a former partner may retain covert or explicit access to shared email accounts, saved passwords, continuous location tracking, cloud backups, smart-home security cameras, video doorbells, digital locks, and financial services. This access enables technology-facilitated abuse, intimate partner surveillance, and psychological intimidation.

Conventional cybersecurity tools fail in this domain because they model threats as unknown external hackers exploiting system vulnerabilities. In interpersonal relationships:
- The adversary previously held legitimate authorization, credentials, and physical possession of devices.
- The user may have low technical literacy, difficulty navigating nested smartphone settings, and high cognitive overload.
- Standard security advice (e.g., abruptly revoking account access or leaving family groups) can trigger push notifications that alert the perpetrator, potentially provoking immediate retaliation.

SafeExit bridges this gap through an empathetic, visually driven, trauma-informed digital safety companion that helps users regain autonomy without assuming every action is safe to take immediately.

---

## 2. Design Thinking Process (Academic Capstone)

### Phase 1: Empathize
- **Research & Survivor Lived Realities:** Identified that survivors face overwhelming cognitive exhaustion and fear. Technical jargon like *"OAuth session revocation"* or *"dual-factor authentication"* creates paralyzing friction.
- **Low-Literacy Needs:** Text-heavy instructions fail low-confidence users. Spoken audio, visual diagrams of settings screens, and everyday metaphors (e.g., *"Your email is the master key"*) are essential.
- **Physical Safety Dependencies:** Digital actions carry physical consequences. Removing Apple Family Sharing or Google Location Sharing dispatches immediate notifications to the organizer's phone.

### Phase 2: Define
- **Point of View (POV):** *Survivors with limited digital literacy need a judgment-free, visually intuitive companion to discover where their personal data is exposed, evaluate the consequences of taking action, and remediate access without triggering immediate perpetrator alerts.*
- **Threat Model:**
  - Zero-trust in local storage: If the adversary inspects the user's phone, no questionnaire answers, safety plans, or history traces must exist in browser storage.
  - Shoulder-surfing defense: Immediate single-keystroke escape to a believable neutral disguise.

### Phase 3: Ideate
- **Culinary Disguise Quick Exit:** Implemented an authentic cooking recipe screen (*"Grandma's Classic Herb Chicken Soup"*) with an interactive ingredient checklist to defeat immediate visual discovery.
- **Audio Equalizer & Narration:** Integrated the Web Speech API with animated audio waveforms and an optional auto-speech narration toggle.
- **Safety Valves:** Introduced explicit *"This action may not be safe for me right now"* and *"I need help"* buttons on every instruction card.
- **Visual Access Flow Explorer:** Built a node-based diagram showing how one shared email cascades into password resets across multiple platforms.

### Phase 4: Prototype
- Fully interactive React 19 application using Tailwind CSS and Lucide icons.
- 7-question visual Safety Check with categorized guidance.
- 6-domain Digital Safety Map (Accounts, Location, Devices, Cloud, Connected Home, Money).
- 5-step guided assistant per domain with visual device mockups and non-escalating alternatives.
- Verified crisis directories for the US, UK, Australia, Canada, India, and International networks.

### Phase 5: Test & Evaluate
- Tested for cognitive ease, readable typography scales, WCAG AA high-contrast compliance, and mobile responsive touch targets ($\ge 44\text{px}$).
- Validated that no personal data or form responses are sent over the network or stored in cookies or `localStorage`.

---

## 3. Key Features

1. **SafeExit Privacy Pulse (Prevention & Early Awareness)**:
   - **Relationship Privacy Checkup**: An accessible questionnaire covering password sharing, location sharing, cloud accounts, connected hardware, account recovery, and financial access before relationship conflicts or breakups escalate.
   - **Guided Digital Footprint Scanner**: Interactive step-by-step verification across 6 domains (Accounts, Location, Devices, Cloud, Smart Home, Financial Access) showing users where settings live in their real apps without performing intrusive automated scans.
   - **Visual Privacy Report**: Personalized status summaries (*Reviewed*, *Needs attention*, *Not checked*) in nonjudgmental language.
   - **Personalized Privacy Action Plan**: Session-only checklist with difficulty indicators and consequence warnings.
2. **Three-Pathway Journey Architecture**:
   - 🛡️ **“Protect My Privacy”**: SafeExit Privacy Pulse for proactive relationship digital hygiene.
   - 🔍 **“Check My Digital Access”**: Rapid 7-question self-audit for post-breakup scenarios.
   - 🧭 **“Help Me Regain Control”**: Full Digital Safety Map and Step-by-Step Assistant for gentle, trauma-informed remediation.
3. **Discreet Quick Exit & Multi-Mode Disguise**: Tap the red Quick Exit button or press the `Escape` key (`Esc`) from any screen to instantly swap the entire viewport to an authentic disguise page with zero visible trace of SafeExit. Supports:
   - 🍲 **Recipe Disguise** (*Grandma's Classic Chicken Soup*)
   - 🔍 **Interactive Google Search Disguise** (Realistic search bar and results)
   - ⛅ **Live Weather Disguise** (Live real-time weather from Open-Meteo)
   - One-click *"Wipe & Leave"* to clear in-memory state.
4. **Interactive Quick Safety Check**: 7 plain-language questions with Yes / No / Not Sure options, spoken audio narration, keyboard shortcuts (`1`, `2`, `3`), and a categorized priority overview.
5. **6-Domain Digital Safety Map**:
   - *My Accounts*: Email, passwords, recovery contacts, signed-in sessions.
   - *My Location*: Google Maps, Apple Find My, and location permissions.
   - *My Devices*: Lock screen passcodes, biometrics, and unrecognized hardware.
   - *My Cloud*: Photo sharing, backup targets, and drive document links.
   - *My Connected Home*: Smart cameras, video doorbells, and home Wi-Fi access.
   - *My Money*: Venmo, PayPal, joint bank statements, and store delivery addresses.
4. **Step-by-Step Safety Assistant**: One instruction per card with visual diagrams, pause/repeat controls, and safe alternative suggestions.
5. **Digital Access Risk Explorer**: Visual relationship mapping demonstrating how access chains migrate from an ex-partner to personal devices.
6. **Personalized Safety Plan**: Dynamically prioritized checklist with difficulty tags, consequence warnings, and a safety warning modal before printing or saving.
7. **Accessibility Suite**: High-contrast mode, text scaling (`sm`, `md`, `lg`, `xl`), browser speech synthesis with waveform indicators, and multi-language support.

---

## 4. Technology Stack & Privacy Architecture

- **Frontend:** React 19, TypeScript, Vite.
- **Styling:** Tailwind CSS (v4) with custom accessibility layers.
- **Icons:** Lucide React.
- **Audio Narration:** Native Web Speech API (`window.speechSynthesis`).
- **Privacy Model:** 100% in-memory ephemeral React state. Zero cookies, zero `localStorage`, zero telemetry, zero analytics trackers, and zero backend database persistence.

---

## 5. Local Setup & Installation

To run SafeExit locally on your machine:

```bash
# 1. Clone the repository
git clone <repo-url>
cd safeexit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Visit `http://localhost:3000` in your web browser.

---

## 6. Future Roadmap

1. **Progressive Web App (PWA) Offline Vault:** An installable offline version that allows encrypted safety checklists with a PIN-protected disguise icon.
2. **Advocate Peer Connect:** Direct, end-to-end encrypted chat with certified domestic violence advocates and legal counselors.
3. **Multilingual Human Voice Packs:** High-fidelity pre-recorded audio in multiple regional dialects with trauma-informed tone and pacing.
4. **Physical AirTag / Bluetooth Tracker Companion:** Guided step-by-step physical inspection routines for hidden Bluetooth beacons and GPS trackers.
