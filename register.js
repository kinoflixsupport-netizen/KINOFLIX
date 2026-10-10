import { json, bodyJson, randomId, hashPassword, cookieHeader, sha256, validEmail, secureCookie } from "../../_lib.js";
export async function onRequestPost({ request, env }) {
  const data = await bodyJson(request);
  if (!data) return json({ error: "Ungültige Anfrage." }, 400);
  const email = String(data.email || "").trim().toLowerCase();
  const name = String(data.name || "").trim().slice(0, 40);
  const password = typeof data.password === "string" ? data.password : "";
  if (!validEmail(email)) return json({ error: "Bitte gib eine gültige E-Mail-Adresse ein." }, 400);
  if (password.length < 10 || password.length > 128) return json({ error: "Das Passwort muss 10 bis 128 Zeichen lang sein." }, 400);
  if (!name || name.length < 2) return json({ error: "Bitte gib einen Namen mit mindestens 2 Zeichen ein." }, 400);
  const id = randomId(16), salt = randomId(16), passHash = await hashPassword(password, salt);
  try {
    await env.DB.prepare("INSERT INTO users(id,email,display_name,password_hash,password_salt) VALUES(?,?,?,?,?)").bind(id,email,name,passHash,salt).run();
  } catch (e) {
    if (String(e).toLowerCase().includes("unique")) return json({ error: "Für diese E-Mail-Adresse gibt es bereits ein Konto." }, 409);
    return json({ error: "Konto konnte nicht erstellt werden. Prüfe die D1-Datenbankbindung." }, 500);
  }
  const profileId = randomId(16);
  await env.DB.prepare("INSERT INTO profiles(id,user_id,name,is_kids) VALUES(?,?,?,0)").bind(profileId,id,name).run();
  const token = randomId(32), tokenHash = await sha256(token), expires = Math.floor(Date.now()/1000) + 1209600;
  await env.DB.prepare("INSERT INTO sessions(id_hash,user_id,expires_at) VALUES(?,?,?)").bind(tokenHash,id,expires).run();
  return json({ user: { id, email, name }, profiles: [{ id: profileId, name, is_kids: 0 }] }, 201, { "Set-Cookie": cookieHeader(token,1209600,secureCookie(request)) });
}
