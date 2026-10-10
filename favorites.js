import { json, bodyJson, currentUser, currentProfile } from "../_lib.js";
export async function onRequestGet({request,env}) {
 const user=await currentUser(request,env); if(!user)return json({error:"Bitte anmelden."},401);
 const profile=await currentProfile(request,env,user.id); if(!profile)return json({favorites:[]});
 const rows=await env.DB.prepare("SELECT title_id FROM favorites WHERE profile_id=? ORDER BY created_at DESC").bind(profile.id).all();
 return json({profile, favorites:(rows.results||[]).map(r=>r.title_id)});
}
export async function onRequestPost({request,env}) {
 const user=await currentUser(request,env); if(!user)return json({error:"Bitte anmelden."},401);
 const data=await bodyJson(request); const titleId=String(data?.title_id||"").slice(0,100);
 if(!/^[a-z0-9-]+$/.test(titleId))return json({error:"Ungültiger Titel."},400);
 const profile=await currentProfile(request,env,user.id); if(!profile)return json({error:"Kein Profil vorhanden."},400);
 const existing=await env.DB.prepare("SELECT title_id FROM favorites WHERE profile_id=? AND title_id=?").bind(profile.id,titleId).first();
 if(existing)await env.DB.prepare("DELETE FROM favorites WHERE profile_id=? AND title_id=?").bind(profile.id,titleId).run();
 else await env.DB.prepare("INSERT INTO favorites(profile_id,title_id) VALUES(?,?)").bind(profile.id,titleId).run();
 return json({title_id:titleId,favorite:!existing});
}
