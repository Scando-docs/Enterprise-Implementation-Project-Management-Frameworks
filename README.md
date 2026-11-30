# Enterprise Implementation Project Management Frameworks

A set of professional, bilingual (English / Arabic), responsive HTML governance frameworks designed for enterprise software implementations (such as ERP, CRM, and digital transformation projects).

These frameworks replace static project charter appendices with dynamic, actionable, and visually polished operational guides that can be directly linked from any master project charter.

## Purpose of the Repository

In complex enterprise deployments, standard project charters often contain vague governance sections (Issue, Risk, and Change Management) that lack actionable SLAs, clear escalation paths, and operational workflows.

This repository provides modular, vendor-agnostic frameworks that ensure:

- **Controlled Scope:** A formalized 6-step Change Request (CR) workflow prevents scope creep by enforcing 5-working-day technical impact assessments, written client approvals, and baseline updates.
- **Predictable Delivery:** Strict SLAs across 4 priority tiers (`Critical`, `High`, `Medium`, `Low`) and a time-based escalation matrix prevent roadblocks during high-stakes phases such as Data Migration and User Acceptance Testing (UAT).
- **Proactive Oversight:** A continuous 4-phase Risk Management Lifecycle, interactive 3×3 Probability × Impact Matrix, and clear response strategies (`Avoid`, `Mitigate`, `Transfer`, `Accept`) ensure risks are addressed before turning into project-halting issues.

## Repository Structure

| File | Description |
| :--- | :--- |
| `index.html` | Bilingual landing hub linking all governance frameworks with shared navigation. |
| `change_management_framework.html` | 6-step Change Execution Workflow, 5-day technical SLA, and an **Interactive Change Request (CR) Email Builder** with copy-to-clipboard and `mailto:` support. |
| `issue_management_framework.html` | Priority & SLA table, 5-stage Issue Lifecycle, Escalation Matrix, Roles & Responsibilities, Scenarios, and an **Interactive Issue Report Builder** with auto-calculated SLA targets. |
| `risk_management_framework.html` | 4-phase Risk Lifecycle, **Interactive 3×3 Probability × Impact Matrix & Exposure Calculator**, Response Strategies, and Real-World Scenarios. |
| `language.js` / `language.css` | Shared EN/AR bilingual switcher with RTL/LTR support, `localStorage` persistence, shared navigation, accessibility focus styles, and print-to-PDF optimization. |
| `Scando.png` | Brand logo displayed in the shared site navigation. |

## How to Reference in Your Project Charter

Instead of cluttering your master Project Charter with lengthy governance appendices, link directly to the hosted hub or individual framework pages:

```markdown
### Project Governance & Methodologies
For standard operating procedures regarding project execution, please refer to the centralized frameworks:
- **Governance Hub:** [View Frameworks](https://your-github-username.github.io/Enterprise-Implementation-Project-Management-Frameworks/index.html)
- **Change Control & Scope Management:** [View Framework](https://your-github-username.github.io/Enterprise-Implementation-Project-Management-Frameworks/change_management_framework.html)
- **Issue Resolution & SLAs:** [View Framework](https://your-github-username.github.io/Enterprise-Implementation-Project-Management-Frameworks/issue_management_framework.html)
- **Risk Identification & Assessment:** [View Framework](https://your-github-username.github.io/Enterprise-Implementation-Project-Management-Frameworks/risk_management_framework.html)
```

## Key Technical Features

- **Bilingual (English & Arabic):** Instant EN/AR switching with automatic `dir="rtl"`/`dir="ltr"` layout adaptation and persisted preference.
- **Interactive Operational Templates:** Built-in CR Email Builder and Issue Report Builder (with clipboard copy + `mailto:` launch), plus an interactive Risk Exposure Calculator.
- **Accessible & Responsive:** Semantic landmarks, skip-to-content navigation, WCAG AA contrast badges, keyboard focus rings, and mobile-friendly layouts.
- **Print-to-PDF Optimized:** Dedicated `@media print` rules (and a **Print / Save PDF** button) strip navigation and interactive form controls so executive steering committees get clean PDF handouts.
- **Zero External Dependencies:** Pure HTML, CSS, and vanilla JavaScript — runs directly from any static host or local file browser.
