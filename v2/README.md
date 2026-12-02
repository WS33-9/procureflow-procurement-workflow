# ProcureFlow V2

An independent procurement workflow orchestration prototype, using fictional data and illustrative rules. V1 (Streamlit) is preserved in [archive/v1](../archive/v1/).

## Explore the demo
Open the [Vercel production demo](https://procureflow-procurement-workflow-v2.vercel.app/). No account is needed for the browser demo.
1. Load sample workspace.
2. In Client portal, submit a fictional services request with estimated value CAD 45,000 and sensitive information selected.
3. Inspect generated requirements; record fictional evidence references.
4. Switch to Officer workspace, open the request, assign an officer, advance lifecycle, set a next action and follow-up.
5. Load the fictional document in the review sandbox. Review the value discrepancy against the request.
6. Complete requirements before moving from In Progress to Completed.
7. Review Management and configure requirements for future submissions in Rule settings.

## Architecture
Responsive HTML/CSS/JavaScript frontend, local storage demo, optional Supabase password authentication and PostgreSQL REST API, Vercel serverless public configuration endpoint. No private credentials belong in frontend code or Git.
Database setup: database/setup.sql. RLS isolates requests by authenticated workspace owner. Client/officer/management roles are simulated views, not independent authorization roles. Activity history is editable application data, not a tamper-proof audit log. Rules remain browser-local. Document review handles plain text locally using pattern matching, not AI, OCR, or PDF extraction. No production integrations or real procurement policy are represented.

## Deploy
Vercel root directory v2; framework Other; build node build.cjs; output dist. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY for optional cloud access. Never use a secret/service-role key. Create test users in Supabase Authentication to verify cloud behavior. Anonymous demo does not require cloud access.

## Acceptance checklist
- Build parses embedded JavaScript.
- Browser: load samples, submit request, check conditional requirements, search/filter, assign officer, enforce completion gate, review management metrics, change rules and confirm existing checklist is unchanged.
- Review text extraction with matching, mismatched and missing amount; check malicious HTML displays as text.
- Responsive: desktop and mobile keyboard navigation, focus indicators, no clipped actions.
- Cloud: sign in with test user A, create and reload request; sign in with B and verify A's request is inaccessible, including direct REST requests. Verify unauthenticated access denied.
- Confirm deployment and screenshots before labeling release portfolio-ready.

## Product boundary
A workflow layer for request intake, ownership, readiness and coordination. Formal approval and official records remain in source systems. No claim of client validation, production deployment, adoption or quantified outcomes.
