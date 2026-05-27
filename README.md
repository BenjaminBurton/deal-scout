# Deal Scout Pro

Deal Scout Pro is a native iOS application for real estate operators working in creative finance, wholesaling, and Subject-To acquisitions.

Built with React Native and Expo, the platform provides a high-speed field workflow for evaluating opportunities, tracking seller pipelines, and generating investor-ready deal summaries directly from a mobile device.

The system is intentionally designed around three principles:

* operational speed in the field
* native iOS interaction quality
* offline-first reliability

This repository contains the v1 mobile platform.

---

# Product Philosophy

Most real estate tooling is desktop-first, overloaded, and fragmented across CRMs, calculators, spreadsheets, and note-taking systems.

Deal Scout Pro approaches the workflow differently.

The product is optimized for the operator standing in front of a property, talking to a seller, driving comps, or communicating with buyers in real time.

The application emphasizes:

* fast data entry
* immediate feedback loops
* low-friction navigation
* deterministic calculations
* local-first persistence
* native interaction patterns

The result is a lightweight operating system for deal flow rather than a bloated enterprise CRM.

---

# Core Capabilities

## Real-Time Deal Analysis

The analyzer provides immediate investment feedback while data is being entered.

The workflow supports:

* MAO evaluation
* equity estimation
* spread analysis
* investor profit estimation
* ARV multiplier modeling
* Subject-To acquisition analysis

Calculations are deterministic, synchronous, and executed locally on-device.

No external APIs or backend services are required.

---

## Pipeline Management

The pipeline module functions as a lightweight acquisition CRM purpose-built for wholesalers and bird dogs.

Users can:

* track acquisition stages
* manage follow-up schedules
* store seller contact information
* organize Subject-To financing details
* maintain notes and seller context
* search and filter active opportunities

All data persists locally using AsyncStorage.

---

## Investor Reporting

The platform generates shareable deal summaries suitable for:

* buyers
* private lenders
* acquisition partners
* JV operators
* disposition teams

Reports are exportable through the native iOS share sheet using PDF generation via Expo Print.

---

# Architecture

## Mobile-First Native System

This application is not a web wrapper.

The interface and interaction model were designed specifically for iOS using Apple's Human Interface Guidelines as a hard engineering constraint.

The system prioritizes:

* tactile responsiveness
* accessibility compliance
* predictable navigation
* safe area correctness
* keyboard-aware layouts
* native motion and haptics

Every screen, interaction, and component is optimized for single-hand mobile operation.

---

## Technical Stack

| Layer           | Technology   |
| --------------- | ------------ |
| Framework       | React Native |
| Runtime         | Expo         |
| Routing         | Expo Router  |
| Language        | TypeScript   |
| Persistence     | AsyncStorage |
| Animation       | Reanimated   |
| Native Feedback | Expo Haptics |
| Distribution    | EAS Build    |

---

# Design System

The interface system follows a constrained design language focused on clarity, speed, and consistency.

## Principles

* dark-mode-first visual hierarchy
* semantic color usage
* system typography only
* minimum interaction target sizing
* accessibility-first interaction design
* native controls over custom abstractions

The visual system intentionally avoids ornamental UI patterns in favor of operational density and readability.

---

# Operational Characteristics

## Offline-First

The platform is designed to function without network connectivity.

All deal data is stored locally on-device.

This architecture eliminates:

* backend dependency
* sync latency
* authentication complexity
* cloud infrastructure overhead
* API failure points

The application remains fully functional in low-connectivity field environments.

---

## Deterministic State Model

The platform uses local synchronous calculation pipelines and predictable persistence behavior.

There are no:

* background sync jobs
* remote mutation conflicts
* distributed consistency concerns
* server reconciliation layers

This dramatically reduces operational complexity while improving responsiveness.

---

# Product Scope

## Included in v1

* native iOS support
* deal analysis workflows
* pipeline tracking
* Subject-To analysis
* local persistence
* PDF sharing
* seller contact actions
* follow-up management

## Explicitly Excluded

The following systems are intentionally excluded from the v1 architecture:

* authentication
* multi-user collaboration
* backend infrastructure
* MLS integrations
* Zillow or Redfin ingestion
* push notifications
* subscriptions
* Android support
* iPad layouts
* cloud synchronization

This scope discipline keeps the product operationally lightweight and maintainable.

---

# Engineering Standards

## Human Interface Compliance

The application adheres closely to Apple's Human Interface Guidelines.

Key engineering requirements include:

* minimum 44pt interaction targets
* safe-area aware layouts
* Dynamic Type support
* accessibility labeling
* native haptic feedback
* platform-native controls
* predictable navigation patterns

The objective is to achieve native-quality interaction fidelity rather than cross-platform visual imitation.

---

## Performance Philosophy

The application favors simplicity and deterministic execution over unnecessary abstraction.

Key decisions include:

* local-first persistence
* minimal dependency surface area
* direct React Native primitives
* constrained navigation architecture
* isolated calculation utilities
* predictable rendering behavior

This produces a faster and more maintainable mobile codebase.

---

# Development Environment

## Requirements

* Node.js
* Expo CLI
* Xcode
* iOS Simulator or physical iPhone
* EAS CLI

---

# Local Development

```bash
npm install

npx expo start
```

Run on iOS:

```bash
npx expo run:ios
```

---

# Distribution

The application uses EAS Build for internal distribution and App Store deployment.

## Preview Build

```bash
eas build --platform ios --profile preview
```

## Production Build

```bash
eas build --platform ios --profile production
```

## App Store Submission

```bash
eas submit --platform ios --profile production
```

---

# Repository Structure

```txt
app/
  Native route definitions and screen composition

src/components/
  Shared UI primitives and interaction components

src/constants/
  Design system tokens and layout definitions

src/utils/
  Calculation logic, storage orchestration, and helpers
```

---

# Security & Privacy

The platform does not transmit user deal data to external infrastructure.

No:

* analytics ingestion
* remote tracking
* third-party deal processing
* cloud-hosted persistence

User data remains local to the device unless explicitly shared by the user through iOS system sharing workflows.

---

# Intended Users

Deal Scout Pro is designed for:

* wholesalers
* bird dogs
* creative finance operators
* acquisition managers
* Subject-To investors
* real estate entrepreneurs operating in the field

The application is optimized for fast-moving acquisition workflows rather than enterprise brokerage management.

---

# Version

```txt
v1.0.0
```

---

# License

Private repository.

All rights reserved.
