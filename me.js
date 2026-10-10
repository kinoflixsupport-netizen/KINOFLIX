import { json, currentUser } from "../_lib.js";
export async function onRequestGet({ request, env }) {
  const user=await currentUser(request,env);
  if(!user) return json({error:"Nicht angemeldet."},401);
  const profiles=await env.DB.prepare("SELECT id,name,is_kids FROM profiles WHERE user_id=? ORDER BY created_at").bind(user.id).all();
  return json({user:{id:user.id,email:user.email,name:user.display_name},profiles:profiles.results||[]});
}
