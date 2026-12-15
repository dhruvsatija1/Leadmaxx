import { NextResponse } from "next/server";
export async function GET(){ return NextResponse.json({mode:"demo",insights:[
 {priority:"high",title:"Protect high-performing event investment",moneyAtStake:3650000,detail:"Offline events show strong qualified-lead rate and recorded won revenue. Validate event-level economics before scaling."},
 {priority:"medium",title:"Investigate Meta lead quality",moneyAtStake:390000,detail:"Meta has the lowest sample CPL, but a lower qualified-lead rate than other channels."},
 {priority:"medium",title:"Prioritize BOFU follow-up",moneyAtStake:2400000,detail:"Route high-fit buyers with explicit buying intent to a human owner for rapid follow-up."}
]}); }