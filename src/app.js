const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const app = express();
app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.get("/health", (req, res) => res.json({ ok: true }));
const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 100,
  handler: (req, res) =>
    res.status(429).json({ error: "Túl sok kérés. Próbáld meg később." }),
});
app.use("/api", apiLimiter);
app.use("/api/directors", require("./routes/directors.routes"));
app.use("/api/movies", require("./routes/movies.routes"));
app.use("/api/reviews", require("./routes/reviews.routes"));
app.use((req, res) =>
  res.status(404).json({ error: "Útvonal nem található." }),
);
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err)
    return res.status(400).json({ error: "Hibás JSON." });
  console.error(err);
  res.status(500).json({ error: "Belső szerverhiba." });
});
module.exports = app;
