import { json, bodyJson, currentUser, randomId } from "../_lib.js";
export async function onRequestGet({ request, env }) {
 const user=await currentUser(request,env); if(!user)return json({error:"Bitte anmelden."},401);
 const rows=await env.DB.prepare("SELECT id,name,is_kids FROM profiles WHERE user_id=? ORDER BY created_at").bind(user.id).all();
 return json({profiles:rows.results||[]});
}
export async function onRequestPost({ request, env }) {
 const user=await currentUser(request,env); if(!user)return json({error:"Bitte anmelden."},401);
 const data=await bodyJson(request); const name=String(data?.name||"").trim().slice(0,30); const kids=!!data?.is_kids;
 if(name.length<2)return json({error:"Der Profilname muss mindestens 2 Zeichen haben."},400);
 const count=await env.DB.prepare("SELECT COUNT(*) AS n FROM profiles WHERE user_id=?").bind(user.id).first();
 if((count?.n||0)>=6)return json({error:"Maximal 6 Profile pro Konto."},400);
 const id=randomId(16); await env.DB.prepare("INSERT INTO profiles(id,user_id,name,is_kids) VALUES(?,?,?,?)").bind(id,user.id,name,kids?1:0).run();
 return json({profile:{id,name,is_kids:kids?1:0}},201);
}
export async function onRequestDelete({ request, env }) {
 const user=await currentUser(request,env); if(!user)return json({error:"Bitte anmelden."},401);
 const id=new URL(request.url).searchParams.get("id");
 if(!id)return json({error:"Profil-ID fehlt."},400);
 const count=await env.DB.prepare("SELECT COUNT(*) AS n FROM profiles WHERE user_id=?").bind(user.id).first();
 if((count?.n||0)<=1)return json({error:"Mindestens ein Profil muss erhalten bleiben."},400);
 await env.DB.prepare("DELETE FROM profiles WHERE id=? AND user_id=?").bind(id,user.id).run();
 return json({ok:true});
}
