# Authentication and RBAC scope

The current repository is a demo and does not provide production authentication. The role selector in the dashboard is a visual control only and must not be treated as an authorization boundary.

Production roles proposed by the assessment:
- CRO: view all revenue, attribution, recommendations and approve budget decisions.
- Marketing Ops: manage connectors, campaign data, spend imports and lead imports.
- Sales Rep: view and update only assigned leads and opportunities.
- AI Agent: access only explicitly scoped JSON/MCP tools.

Before production use, implement OIDC or equivalent login, server-side permission checks on every API route, short-lived scoped agent credentials, audit logs, tenant isolation, rate limits and approval gates for write actions.