const { z } = require("zod");
const { GENRES } = require("../models/Movie");
const positiveId = (name) =>
  z
    .number({ error: `A(z) ${name} szám legyen.` })
    .int({ error: `A(z) ${name} egész szám legyen.` })
    .positive({ error: `A(z) ${name} pozitív legyen.` })
    .safe({ error: "Túl nagy azonosító." });
const movieSchema = z.object({
  directorId: positiveId("directorId"),
  title: z
    .string({ error: "A cím szöveg legyen." })
    .trim()
    .min(1, { error: "A cím nem lehet üres." })
    .max(100, { error: "A cím legfeljebb 100 karakter." }),
  year: z
    .number({ error: "Az év szám legyen." })
    .int({ error: "Az év egész szám legyen." })
    .min(1888, { error: "Az év legalább 1888." })
    .max(2100, { error: "Az év legfeljebb 2100." }),
  genre: z
    .enum(GENRES, { error: `A genre értéke: ${GENRES.join(", ")}.` })
    .default("drama"),
}, { error: "JSON objektum szükséges." });
const queryNumber = (name) =>
  z.coerce
    .number({ error: `A(z) ${name} szám legyen.` })
    .int({ error: `A(z) ${name} egész szám legyen.` })
    .positive({ error: `A(z) ${name} pozitív legyen.` });
const movieQuerySchema = z.strictObject(
  {
    q: z
      .string({ error: "A q egyetlen szöveg legyen." })
      .trim()
      .max(100, { error: "A keresés legfeljebb 100 karakter." })
      .optional(),
    genre: z.enum(GENRES, { error: "Érvénytelen genre." }).optional(),
    directorId: queryNumber("directorId").optional(),
    sort: z
      .enum(["id", "title", "year"], { error: "A sort értéke: id, title, year." })
      .default("id"),
    order: z
      .enum(["asc", "desc"], { error: "Az order értéke: asc vagy desc." })
      .default("asc"),
    page: queryNumber("page").default(1),
    limit: queryNumber("limit")
      .max(50, { error: "A limit legfeljebb 50." })
      .default(10),
  },
  { error: "Ismeretlen lekérdezési paraméter." },
);
module.exports = { movieSchema, movieQuerySchema, positiveId };
