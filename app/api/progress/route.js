import {createClient} from '@supabase/supabase-js';
import {NextResponse} from 'next/server';
import {plan,subjects,taskId,unitId} from '../../data';
export const dynamic='force-dynamic';
const validTasks=new Set(plan.flatMap(([d,t])=>t.map((_,i)=>taskId(d,i))));
const validUnits=new Set(subjects.flatMap(([s])=>[1,2,3,4,5].map(n=>unitId(s,n))));
function db(){const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;}
function token(req){const t=req.headers.get('authorization')?.replace(/^Bearer /,'');return /^[a-f0-9]{64}$/.test(t||'')?t:null;}
const json=(v,status=200)=>NextResponse.json(v,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(req){const id=token(req);if(!id)return json({error:'Invalid device key'},400);const client=db();if(!client)return json({error:'Cloud not configured'},503);const {data,error}=await client.from('study_progress').select('tasks,units').eq('id',id).maybeSingle();return error?json({error:'Database unavailable'},500):json({progress:data});}
export async function PUT(req){const id=token(req);if(!id)return json({error:'Invalid device key'},400);const client=db();if(!client)return json({error:'Cloud not configured'},503);let body;try{body=await req.json()}catch{return json({error:'Invalid JSON'},400)};if(!body||!Array.isArray(body.tasks)||!Array.isArray(body.units)||body.tasks.length>validTasks.size||body.units.length>validUnits.size||!body.tasks.every(k=>validTasks.has(k))||!body.units.every(k=>validUnits.has(k)))return json({error:'Invalid progress'},400);const {error}=await client.from('study_progress').upsert({id,tasks:[...new Set(body.tasks)],units:[...new Set(body.units)],updated_at:new Date().toISOString()});return error?json({error:'Database unavailable'},500):json({ok:true});}
