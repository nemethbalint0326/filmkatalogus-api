const app = require("./app");
const initDatabase = require("./db/init");
const port = process.env.PORT || 3000;
initDatabase()
  .then(() => app.listen(port, () => console.log(`API: http://localhost:${port}`)))
  .catch((error) => {
    console.error("Az adatbázis indítása sikertelen:", error);
    process.exitCode = 1;
  });
