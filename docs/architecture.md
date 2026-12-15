# LeadMaxx architecture

```mermaid
flowchart LR
  A[Ad platforms / forms / events] --> B[Connectors and CSV import]
  B --> C[Lead identity and normalization]
  C --> D[(Lead and campaign store)]
  D --> E[Attribution and scoring]
  E --> F[CRO dashboard]
  E --> G[Budget scenario planner]
  D --> H[JSON agent API]
  H --> I[MCP tools / external agents]
  D --> J[CRM sync — planned]
```

The current assessment MVP uses seeded in-memory demo data in the dashboard and illustrative API datasets. CSV import updates the browser session and de-duplicates on email. A persistent database, live connectors, full attribution graph and hosted MCP service are future milestones.