# ProcureFlow

**Procurement workflow orchestration**

An independently developed, fictional enterprise SaaS implementation case exploring how organizations can coordinate procurement requests, collect supporting information, establish ownership, and identify work requiring attention.

[Explore the live application](https://procureflow-procurement-workflow-v2.vercel.app/) · [Technical documentation](v2/README.md) · [Original implementation case](archive/v1/docs/01_project_brief.md)

## Product showcase

Screenshots of the live V2 browser demo, using fictional sample scenarios and illustrative rules.

### Officer workspace

Searchable request queue with ownership, checklist readiness and next actions.

![Officer workspace](assets/officer-workspace.png)

### Client portal

Purchase request intake with dynamically generated requirements.

![Client portal](assets/client-portal.png)

### Request detail

Requirements checklist, lifecycle status, assignment and follow-up.

![Request detail](assets/request-detail.png)

### Management reporting

Workload distribution, lifecycle metrics and intervention queue.

![Management reporting](assets/management-reporting.png)

### Supporting document review

Local rule-based extraction with source excerpts and successful value comparison.

![Supporting document review](assets/document-review.png)

### Configurable rules

Illustrative category-specific requirements and review thresholds.

![Configurable rules](assets/rule-settings.png)

## Business problem

Procurement requests often move across teams, communication channels and systems. Even when formal approvals, purchasing transactions and official records have established systems of record, operational coordination can remain fragmented.

ProcureFlow explores a shared workflow layer that helps users understand who owns a request, what information is outstanding, what needs to happen next, and where intervention is required.

## Product capabilities

| Workspace | Capabilities |
| --- | --- |
| Client portal | Submit purchase requests, receive conditional requirements and track progress. |
| Officer workspace | Search and filter requests, assign ownership, maintain next actions, review evidence and manage lifecycle transitions. |
| Management | Review workload, lifecycle distribution, missing requirements and overdue follow-ups. |
| Rule settings | Configure category-specific requirements and review thresholds for future requests. |

The browser demo uses synthetic examples and requires no application account. Role switching demonstrates different user perspectives; it is not production role-based authorization.

## Try the workflow

1. Load the sample workspace or submit an invented purchase request.
2. Select a category, estimated value and information-access requirements.
3. Inspect the automatically generated checklist.
4. Switch to the officer workspace, assign an officer and progress the request.
5. Review sample supporting document text and compare extracted candidate values with the request.
6. Complete outstanding requirements before closing the request.
7. Explore management reporting and rule configuration.

Use invented information only. The browser demo can be reset without changing the original sample definitions.

## Design decisions

- Separate intake from procurement ownership.
- Distinguish lifecycle status from outstanding actions and readiness.
- Generate requirements from configurable rules rather than asking requestors to interpret organizational policy.
- Keep formal approvals and official records in their authoritative systems.
- Flag ambiguous document values for human review; do not automate approval decisions.
- Preserve historical request checklists when rules change.

## Architecture and implementation

V2 uses responsive HTML, CSS and JavaScript, with a browser-local demonstration mode and optional Supabase-backed authenticated workspaces. Vercel hosts the frontend and a public configuration endpoint. PostgreSQL row-level security policies are defined for workspace-owner isolation.

Document review currently uses local text pattern matching, not generative AI, OCR or persistent document storage. Configuration is browser-local. Activity history is application data rather than a tamper-proof audit log.

The repository retains the original Python, Streamlit and DuckDB prototype and its implementation materials in the V1 archive. These materials cover discovery, process mapping, scope, data and integration considerations, security, UAT, training and go-live readiness. They describe the original iteration and should not be interpreted as features implemented in V2.

## Repository guide

| Path | Purpose |
| --- | --- |
| [v2/](v2/) | Current application, deployment configuration and technical guide |
| [v2/database/setup.sql](v2/database/setup.sql) | PostgreSQL schema and access policies |
| [v2/test.cjs](v2/test.cjs) | Targeted regression checks |
| [assets/](assets/) | Current V2 screenshots |
| [archive/v1/](archive/v1/) | Original Streamlit prototype and implementation materials |

## Verification status

The V2 deployment has reported success. Sixteen targeted requirements, lifecycle and document-review assertions have passed and are integrated into the deployment build. Screenshots demonstrate selected browser views; they do not establish full end-to-end browser testing or cloud persistence and access isolation. Historical binary files and live database contents have not been independently audited in full.

Run the V2 regression checks with `node v2/test.cjs`. For deployment instructions, see [V2 technical documentation](v2/README.md).

## Fictional case and confidentiality

ProcureFlow is independently developed for learning and portfolio purposes. The intended demonstration datasets, organizations, users, scenarios and documents are fictional. Do not enter personal information, confidential information or employer materials. The project does not claim affiliation, endorsement, real client validation, production adoption or measured business outcomes.

The original Streamlit prototype is archived; Vercel is the current demonstration platform.
