const { z } = require("zod");
const directorSchema = z.object({
  name: z
    .string({ error: "A név szöveg legyen." })
    .trim()
    .min(1, { error: "A név nem lehet üres." })
    .max(80, { error: "A név legfeljebb 80 karakter." }),
  country: z
    .string({ error: "Az ország szöveg legyen." })
    .trim()
    .max(60, { error: "Az ország legfeljebb 60 karakter." })
    .default(""),
}, { error: "JSON objektum szükséges." });
module.exports = { directorSchema };
