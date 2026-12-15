import { NextRequest, NextResponse } from "next/server";
const sample = [
 {id:"lead-001",name:"Aarav Mehta",email:"aarav@northstarcement.in",company:"Northstar Cement",source:"LinkedIn",stage:"BOFU",status:"Opportunity",score:94},
 {id:"lead-002",name:"Isha Kapoor",email:"isha@cloudnine.io",company:"CloudNine Systems",source:"Google",stage:"MOFU",status:"Qualified",score:88},
 {id:"lead-003",name:"Kabir Sethi",email:"kabir@brightmedia.co",company:"Bright Media",source:"Meta",stage:"MOFU",status:"New",score:66}
];
export async function GET(){ return NextResponse.json({count:sample.length,leads:sample}); }
export async function POST(req:NextRequest){
 try { const body=await req.json(); const rows=Array.isArray(body)?body:body.leads; if(!Array.isArray(rows)) return NextResponse.json({error:"Expected an array of leads or {leads:[]}."},{status:400});
 const normalized=rows.filter((x:any)=>x&&typeof x.email==="string"&&x.email.includes("@")).map((x:any,i:number)=>({...x,id:x.id||"import-"+(i+1),email:x.email.toLowerCase().trim()}));
 const deduplicated=[...new Map(normalized.map((x:any)=>[x.email,x])).values()];
 return NextResponse.json({received:rows.length,valid:normalized.length,deduplicated:deduplicated.length,leads:deduplicated,note:"Demo endpoint validates and deduplicates this request only; persistence is not configured."});
 } catch { return NextResponse.json({error:"Invalid JSON body."},{status:400}); }
}