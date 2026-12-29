import {createClient} from '@supabase/supabase-js';
import {NextResponse} from 'next/server';
import {plan,subjects,taskId,unitId} from '../../data';
export const dynamic='force-dynamic';
const validTasks=new Set(plan.flatMap(([d,t])=>t.map((_,i)=>taskId(d,i))));
const validUnits=new Set(subjects.flatMap(([s])=>[1,2,3,4,5].map(n=>unitId(s,n))));
function db(){const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;}
const json=(v,status=200)=>NextResponse.json(v,{status,headers:{'Cache-Control':'no-store'}});

// Reserved key compatible with the original table constraint.
const sharedId = '0'.repeat(64);
const fields = {tasks: validTasks, units: validUnits};

async function load(client) {
  const table = () => client.from('study_progress');
  const {data} = await table().select('tasks,units,updated_at')
    .eq('id', sharedId).maybeSingle().throwOnError();
  if (data) return data;

  // Import this single user's old device records once. A concurrent
  // initializer must never overwrite an already edited shared row.
  const {data: rows} = await table().select('tasks,units').neq('id', sharedId).throwOnError();
  const seed = {id: sharedId};
  for (const [field, valid] of Object.entries(fields)) {
    seed[field] = [...new Set(rows.flatMap(row => row[field]).filter(id => valid.has(id)))];
  }
  await table().upsert(seed, {ignoreDuplicates:true}).throwOnError();
  return (await table().select('tasks,units,updated_at').eq('id', sharedId).single().throwOnError()).data;
}

async function progress(changes) {
  const client = db();
  if (!client) return json({error:'Cloud not configured'},503);
  try {
    for (let attempt = 0; attempt < 5; attempt++) {
      const row = await load(client);
      const next = {tasks:row.tasks, units:row.units};
      if (!changes) return json({progress: next});
      for (const field of Object.keys(fields)) {
        const ids = new Set(row[field]);
        for (const [id, checked] of Object.entries(changes[field])) {
          if (checked) ids.add(id);
          else ids.delete(id);
        }
        next[field] = [...ids];
      }
      // Retry against fresh data if another device wrote since the read.
      const updated_at = new Date(Math.max(Date.now(), Date.parse(row.updated_at)+1)).toISOString();
      const {data} = await client.from('study_progress').update({...next, updated_at})
        .eq('id',sharedId).eq('updated_at',row.updated_at).select('id').maybeSingle().throwOnError();
      if (data) return json({progress:next});
    }
    return json({error:'Retry sync'},409);
  } catch {
    return json({error:'Database unavailable'},500);
  }
}

export function GET() { return progress(); }

export async function PATCH(req) {
  const changes = await req.json().catch(() => null);
  for (const [field, valid] of Object.entries(fields)) {
    const map = changes?.[field];
    if (!map || typeof map !== 'object' || Array.isArray(map) ||
        !Object.entries(map).every(([id,value]) => valid.has(id) && typeof value === 'boolean')) {
      return json({error:'Invalid progress'},400);
    }
  }
  return progress(changes);
}
