import { json, bodyJson, hashPassword, randomId, sha256, cookieHeader, validEmail, secureCookie } from "../../_lib.js";
export async function onRequestPost({ request, env }) {
  const data = await bodyJson(request);
  if (!data) return json({ error: "Ungültige Anfrage." }, 400);
  const email = String(data.email || "").trim().toLowerCase();
  const password = typeof data.password === "string" ? data.password : "";
  if (!validEmail(email) || password.length < 1 || password.length > 128) return json({ error: "E-Mail oder Passwort ist falsch." }, 401);
  const user = await env.DB.prepare("SELECT id,email,display_name,password_hash,password_salt FROM users WHERE email=?").bind(email).first();
  if (!user) return json({ error: "E-Mail oder Passwort ist falsch." }, 401);
  const calculated = await hashPassword(password,user.password_salt);
  if (calculated !== user.password_hash) return json({ error: "E-Mail oder Passwort ist falsch." }, 401);
  const token = randomId(32), tokenHash = await sha256(token), expires = Math.floor(Date.now()/1000)+1209600;
  await env.DB.prepare("INSERT INTO sessions(id_hash,user_id,expires_at) VALUES(?,?,?)").bind(tokenHash,user.id,expires).run();
  const profiles = await env.DB.prepare("SELECT id,name,is_kids FROM profiles WHERE user_id=? ORDER BY created_at").bind(user.id).all();
  return json({ user: { id:user.id,email:user.email,name:user.display_name }, profiles: profiles.results || [] },200,{"Set-Cookie":cookieHeader(token,1209600,secureCookie(request))});
}
