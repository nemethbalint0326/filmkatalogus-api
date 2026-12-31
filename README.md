# Filmkatalógus API - rendezők, filmek, értékelések

Node.js 20+ szükséges. `npm install`, majd `npm start` (fejlesztéshez `npm run dev`). Az adatok a `data/movies.sqlite` fájlba kerülnek. Üres adatbázis esetén induláskor 3 példa rendező, film és értékelés jön létre. Tiszta induláshoz töröld a helyi adatfájlt, vagy állítsd a `DB_FILE=:memory:` környezeti változót.

## Felépítés
- `src/server.js` - adatbázis inicializálása (`db/init.js`), majd a szerver indítása
- `src/app.js` - az Express alkalmazás összeállítása (middleware-ek, útvonalak, hibakezelés)
- `src/db/` - Sequelize-kapcsolat és a táblák létrehozása, példaadatok
- `src/models/` - Sequelize modellek és kapcsolataik (`associations.js`)
- `src/schemas/` - Zod sémák a bemenet ellenőrzéséhez
- `src/middlewares/validate.js` - body, id és query ellenőrzése
- `src/controllers/` - kérések feldolgozása, válaszok összeállítása
- `src/routes/` - útvonalak erőforrásonként

Használt csomagok: `express`, `sequelize` + `sqlite3` (adatbázis), `zod` (validáció), `morgan` (kérésnapló), `helmet` (biztonsági fejlécek), `cors` (a `http://localhost:5173` frontend elérheti), `express-rate-limit` (percenként legfeljebb 100 kérés az `/api` alatt, utána 429).

## Erőforrások
- **Rendező** (`directors`): `name`, `country`. Egy rendezőhöz több film tartozhat.
- **Film** (`movies`): `directorId`, `title`, `year`, `genre` (`drama`, `comedy`, `scifi`, `thriller`, `animation`; alapértelmezett: `drama`). Egy filmhez több értékelés tartozhat.
- **Értékelés** (`reviews`): `movieId`, `author`, `rating` (1-5), `comment`.

## API
- `GET /health` - a szerver állapota: `{"ok":true}`
- `GET/POST /api/directors`, `GET/PUT/DELETE /api/directors/:id`
- `GET /api/directors/:id/movies`
- `GET/POST /api/movies`, `GET/PUT/DELETE /api/movies/:id`
- `GET /api/movies/:id/reviews`
- `GET /api/movies?q=dune&genre=scifi&directorId=1&sort=year&order=desc&page=1&limit=10`
- `GET/POST /api/reviews`, `GET/PUT/DELETE /api/reviews/:id`

POST rendező: `{"name":"Greta Gerwig","country":"Egyesült Államok"}`. POST film: `{"directorId":1,"title":"Arrival","year":2016,"genre":"scifi"}`. POST értékelés: `{"movieId":1,"author":"Anna","rating":5,"comment":"Látványos."}`. PUT teljes mezőkészletet vár. A filmlista válasza `{items,total,page,limit,pages}`, a film mellett a rendező is szerepel (`director: {id, name}`).

Státuszkódok: létrehozás 201, törlés 204. Rossz bemenet 400, a hibák mezőnként: `{"error":"Érvénytelen kérés.","details":[{"field":"year","message":"Az év legalább 1888."}]}`. Nem létező rekord vagy útvonal 404, túl sok kérés 429. Rendező törlésekor a filmjei, film törlésekor az értékelései is törlődnek.

A keresett szöveg és a szűrők kötött paraméterként kerülnek SQL-be, a rendezési mező csak engedélyezett listából választható.
