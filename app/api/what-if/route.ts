import { NextRequest, NextResponse } from "next/server";
const benchmarks:Record<string,{spend:number;cpl:number;leads:number;won:number;revenue:number}> = {
 LinkedIn:{spend:820000,cpl:4457,leads:184,won:3,revenue:3650000},
 Google:{spend:610000,cpl:2585,leads:236,won:2,revenue:2100000},
 Meta:{spend:390000,cpl:1258,leads:310,won:1,revenue:680000},
 "Offline events":{spend:540000,cpl:5870,leads:92,won:2,revenue:3650000},
 Website:{spend:160000,cpl:2162,leads:74,won:1,revenue:780000}
};
export async function POST(req:NextRequest){try{
 const {channel,additionalBudget}=await req.json(); const b=benchmarks[String(channel)]; const amount=Number(additionalBudget);
 if(!b||!Number.isFinite(amount)||amount<0) return NextResponse.json({error:"Provide a valid channel and non-negative additionalBudget."},{status:400});
 const diminishingReturns=1+amount/(b.spend*2.2), leads=Math.round((amount/b.cpl)/diminishingReturns), deals=Math.round(leads*(b.won/b.leads)), revenue=deals*(b.revenue/Math.max(b.won,1));
 return NextResponse.json({channel,additionalBudget:amount,estimatedLeads:leads,estimatedDeals:deals,estimatedWonRevenue:Math.round(revenue),estimatedRoas:amount?Number((revenue/amount).toFixed(2)):null,diminishingReturns:Number(diminishingReturns.toFixed(2)),assumptions:"Illustrative scenario based on sample CPL, observed win rate and average deal value. Not a causal forecast."});
 }catch{return NextResponse.json({error:"Invalid JSON body."},{status:400});}}