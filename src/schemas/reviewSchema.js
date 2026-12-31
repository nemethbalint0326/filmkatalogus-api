const { z } = require("zod");
const { positiveId } = require("./movieSchema");
const reviewSchema = z.object({
  movieId: positiveId("movieId"),
  author: z
    .string({ error: "A szerző szöveg legyen." })
    .trim()
    .min(1, { error: "A szerző nem lehet üres." })
    .max(60, { error: "A szerző legfeljebb 60 karakter." }),
  rating: z
    .number({ error: "A rating szám legyen." })
    .int({ error: "A rating egész szám legyen." })
    .min(1, { error: "A rating legalább 1." })
    .max(5, { error: "A rating legfeljebb 5." }),
  comment: z
    .string({ error: "A megjegyzés szöveg legyen." })
    .trim()
    .max(500, { error: "A megjegyzés legfeljebb 500 karakter." })
    .default(""),
}, { error: "JSON objektum szükséges." });
module.exports = { reviewSchema };
