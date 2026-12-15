import { NextResponse } from "next/server";

const channels = [
  { name: "LinkedIn", spend: 820000, leads: 184, qualified: 76, wonRevenue: 3650000 },
  { name: "Google", spend: 610000, leads: 236, qualified: 88, wonRevenue: 2100000 },
  { name: "Meta", spend: 390000, leads: 310, qualified: 49, wonRevenue: 680000 },
  { name: "Offline events", spend: 540000, leads: 92, qualified: 53, wonRevenue: 3650000 },
  { name: "Website", spend: 160000, leads: 74, qualified: 38, wonRevenue: 780000 }
];

export async function GET() {
  const spend = channels.reduce((sum, channel) => sum + channel.spend, 0);
  const wonRevenue = channels.reduce((sum, channel) => sum + channel.wonRevenue, 0);
  return NextResponse.json({
    product: "LeadMaxx",
    mode: "demo",
    currency: "INR",
    generatedAt: new Date().toISOString(),
    summary: { marketingSpend: spend, recordedWonRevenue: wonRevenue, observedRoas: Number((wonRevenue / spend).toFixed(2)) },
    channels
  });
}