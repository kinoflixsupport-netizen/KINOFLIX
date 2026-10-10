# KINOFLIX – Full-Stack Starter für Cloudflare Pages

KINOFLIX ist ein responsiver Streaming-Katalog mit Profilwahl, Login/Registrierung, Titelsuche, Trailer-/Vorschau-Ansicht und „Meine Liste“. Das Backend nutzt **Cloudflare Pages Functions + D1**. Es streamt keine urheberrechtlich geschützten Filme; die Trailer-Karten sind für offizielle Trailer-Embeds bzw. eigene, lizenzierte Vorschau-URLs vorbereitet.

## Funktionen
- Registrierung und Login mit gehashten Passwörtern (PBKDF2/Web Crypto)
- Serverseitige Sessions in D1, HttpOnly-Cookie, SameSite=Lax, Secure in Produktion
- Logout und aktueller Benutzer-Endpunkt
- Profile je Konto (erstellen, auswählen, löschen)
- Favoritenliste je Profil
- Titelkatalog, Suche und Detailansicht
- Trailer-/Vorschau-Player für YouTube-Video-IDs oder eigene lizenzierte MP4-URLs
- Cloudflare Pages-kompatible API unter `/api/*`

## 1. Cloudflare D1 einrichten
1. Cloudflare Dashboard → **Workers & Pages → D1 SQL Database** → Create database, z. B. `kinoflix-db`.
2. In den Pages-Projekteinstellungen → **Settings → Functions → D1 database bindings** die Datenbank mit Binding-Namen `DB` verbinden.
3. In D1 Console `schema.sql` ausführen.

## 2. Deploy
1. Projektdateien in ein GitHub-Repository hochladen (die Dateien und Ordner in diesem ZIP, nicht den ZIP-Ordner als verschachtelten Unterordner).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: **None**. Build command leer lassen (oder `exit 0`, falls das Dashboard einen verlangt). Build output directory: `/` bzw. der Repository-Root.
4. Unter Settings → Functions → D1 database bindings `DB` hinzufügen.
5. Deploy. Die `functions/`-Ordnerstruktur muss im Repository-Root liegen.

## 3. Lokale Entwicklung (optional)
Mit Node.js und Wrangler:
```bash
npm install
npx wrangler pages dev . --d1 DB=kinoflix-db
```
Die lokale D1-Datenbank muss vorher mit `schema.sql` initialisiert werden. Für Details siehe Cloudflare Pages Functions / D1 Dokumentation.

## 4. Admin / Katalog anpassen
- `public/app.js`: Frontend-Logik und Titelkatalog
- `public/style.css`: Design
- `public/index.html`: Markup
- `functions/api/titles.js`: API-Katalog
- `schema.sql`: Datenbanktabellen

## Sicherheitshinweise
- Passwörter werden nicht im Klartext gespeichert; es wird PBKDF2 mit zufälligem Salt verwendet.
- Session-Cookies sind HttpOnly. In Produktion ist `Secure` aktiv.
- Setze eine passende Rate-Limit-Regel/WAF für `/api/auth/*`, aktiviere E-Mail-Verifizierung/Passwort-Reset vor öffentlichem Launch und prüfe Datenschutz-/Impressumspflichten.
- Dieses Starterprojekt enthält keine E-Mail-Verifizierung, Passwort-zurücksetzen, Zahlungsabwicklung oder Rechteverwaltung für Videoquellen.
- Verwende ausschließlich eigene Inhalte oder Trailer/Embeds, für die du die erforderlichen Rechte hast.
