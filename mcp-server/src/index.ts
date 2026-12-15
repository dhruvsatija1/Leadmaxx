import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const apiBase = process.env.LEADMAXX_API_URL ?? "http://localhost:3000";
const token = process.env.LEADMAXX_AGENT_TOKEN;
async function getJson(path: string) {
  const response = await fetch(new URL(path, apiBase), { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  if (!response.ok) throw new Error(`LeadMaxx API returned ${response.status}`);
  return response.json() as Promise<unknown>;
}
const server = new McpServer({ name: "leadmaxx", version: "1.0.0" });
server.tool("get_overview", "Retrieve LeadMaxx marketing spend and recorded revenue KPIs", {}, async () => ({ content: [{ type: "text", text: JSON.stringify(await getJson("/api/overview"), null, 2) }] }));
server.tool("get_leads", "Retrieve the demo unified lead list", {}, async () => ({ content: [{ type: "text", text: JSON.stringify(await getJson("/api/leads"), null, 2) }] }));
server.tool("get_insights", "Retrieve money-ranked revenue observations", {}, async () => ({ content: [{ type: "text", text: JSON.stringify(await getJson("/api/insights"), null, 2) }] }));
server.tool("what_if", "Estimate additional leads, deals and revenue from incremental channel spend", { channel: z.enum(["LinkedIn", "Google", "Meta", "Offline events", "Website"]), additionalBudget: z.number().min(0) }, async ({ channel, additionalBudget }) => {
  const response = await fetch(new URL("/api/what-if", apiBase), { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ channel, additionalBudget }) });
  const result = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(result));
  return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
});
const transport = new StdioServerTransport();
await server.connect(transport);