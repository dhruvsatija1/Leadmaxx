# LeadMaxx — Agentic Lead Operating System

A CRO-first revenue command center that connects marketing spend to lead quality, pipeline and recorded revenue. This public assessment MVP is built with Next.js 14, React and TypeScript.

## Product capabilities
- CRO overview of marketing spend, recorded won revenue, open pipeline, observed ROAS and channel performance.
- Unified lead workspace with channel/campaign tags, TOFU/MOFU/BOFU funnel stages, lead status, score and reason.
- CSV import with email-based duplicate detection and CSV export.
- Channel-level observed revenue report with spend, CPL, qualified rate, won revenue and observed ROAS.
- Incremental budget planner with a diminishing-returns penalty and stated assumptions.
- Human sales team scoreboard using sample outcomes.
- Agent workspace with JSON preview and an agent-readable endpoint at `/api/agent/summary`.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Sample data
Upload `data/sample-leads.csv` from the Leads workspace to test CSV import.

## API
- `GET /api/agent/summary` — returns structured demo KPIs and channel totals.
- `GET /api/overview` — overview metrics and channel data.
- `GET /api/leads` / `POST /api/leads` — read or submit lead records.
- `GET /api/insights` — sample money-ranked observations.
- `POST /api/what-if` — incremental channel budget scenario.

## Deploy
Import this public repository into Vercel. Choose Next.js and deploy. The demo dashboard and APIs require no API keys.

## Important limitations
This is an assessment MVP, not a production revenue platform:
- All campaign and CRM values are illustrative sample data; no Meta, Google, LinkedIn or offline accounts are connected.
- Attribution is channel-level observed won revenue divided by spend. It is not first-touch, last-touch or multi-touch attribution and does not establish causation.
- Lead scoring is an explainable deterministic demo heuristic, not a trained predictive model.
- Budget outcomes are directional scenarios with diminishing returns, not causal forecasts or guarantees.
- The role selector is a visual demo only; real authentication and server-enforced RBAC are not implemented.
- Agent JSON is a demonstrator API. Production use needs authentication, scoped agent tokens, audit logs, tenant isolation and rate limiting.
- HubSpot/Salesforce write-back and outcome synchronization are not yet enabled.
- The agent workspace documents MCP tool concepts; a separately hosted, authenticated MCP server is a next implementation milestone.

## Next engineering milestones
1. PostgreSQL schema, migrations and tenant isolation.
2. Real ad, website-form and event connectors with incremental sync and retries.
3. Contact identity resolution and touchpoint-level attribution.
4. OIDC login, server-enforced RBAC, scoped agent tokens and audit trail.
5. HubSpot/Salesforce OAuth, lead push and won/lost outcome sync.
6. Outcome-trained lead scoring with temporal evaluation and monitoring.
7. Backtested budget optimization and authenticated MCP transport.

## License
MIT.
