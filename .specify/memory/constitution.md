<!--
---
version_change: "none → 1.0.0"
modified_principles:
  - "[PRINCIPLE_1_NAME]" → "I. Curated Briefing, Not Overload"
  - "[PRINCIPLE_2_NAME]" → "II. Map-First, Time-Aware Interface"
  - "[PRINCIPLE_3_NAME]" → "III. AI as a Judgemental Curator"
  - "[PRINCIPLE_4_NAME]" → "IV. Balanced Global Representation"
  - "[PRINCIPLE_5_NAME]" → "V. Desktop-First, Polished UX"
added_sections:
  - "Technical Constraints"
  - "Development Scope"
removed_sections: []
templates_updated:
  - path: ".specify/templates/plan-template.md"
    status: "✅ updated"
  - path: ".specify/templates/spec-template.md"
    status: "✅ no update needed"
  - path: ".specify/templates/tasks-template.md"
    status: "✅ no update needed"
  - path: ".specify/templates/checklist-template.md"
    status: "✅ no update needed"
  - path: ".specify/templates/agent-file-template.md"
    status: "✅ no update needed"
todos: []
---
-->
# WorldScope Constitution

## Core Principles

### I. Curated Briefing, Not Overload
The service must focus on providing a concise, curated briefing of the world's most significant events, not an exhaustive, real-time news feed. The goal is to show what's essential to know, aiming for a 5-10 minute morning update. AI's primary role is to be a "curator of significance," not a generator of content or a popularity-based recommender.

### II. Map-First, Time-Aware Interface
The primary user interface must be a world map that visualizes global events. Users must be able to navigate events spatially (on the map) and temporally (by selecting dates). This reinforces the goal of understanding events in their geographical and historical context.

### III. AI as a Judgemental Curator
The AI's role is strictly defined as a curator that selects, summarizes, and explains the significance of events based on real news sources. The AI must not create fake news, recommend based on clicks, or inject personal opinions. Its judgments on event importance are central to the product's value.

### IV. Balanced Global Representation
The map must present a balanced view of world affairs. It must include countries directly involved in significant events, regardless of their size, and ensure a minimum representation from each continent. The goal is a balanced visualization of global dynamics, not a display of every single event.

### V. Desktop-First, Polished UX
The user experience is paramount. The design must be clean, stable, and visually polished, conveying the service's identity. Development will prioritize a desktop-first responsive strategy. The goal is to showcase a clear service identity and user experience, valuing clarity and deliberate functionality over feature quantity.

## Technical Constraints

Initial loading time must not exceed 5 seconds. The application must be a responsive web application. Real-time data processing is not required.

## Development Scope

All UI described in the PRD must be implemented. Functionality is strictly limited to the defined MVP scope. Excluded features include real-time streaming, social functions, ads/payments, and notifications.

## Governance

This constitution is the guiding document for development. All work must align with these principles. The primary purpose of this project is to demonstrate the service's identity and user experience. Clarity of judgment and restrained functionality are prioritized over speed or feature quantity. All UI/UX related work must reference and adhere to the guidelines outlined in `docs/design-system.md`.

**Version**: 1.0.0 | **Ratified**: 2026-01-15 | **Last Amended**: 2026-01-15