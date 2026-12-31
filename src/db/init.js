const sequelize = require("./sequelize");
const { Director, Movie, Review } = require("../models/associations");
async function initDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();
  if ((await Director.count()) === 0) {
    const [villeneuve, antal, tarantino] = await Director.bulkCreate([
      { name: "Denis Villeneuve", country: "Kanada" },
      { name: "Antal Nimród", country: "Magyarország" },
      { name: "Quentin Tarantino", country: "Egyesült Államok" },
    ]);
    const [dune, kontroll, pulpFiction] = await Movie.bulkCreate([
      { directorId: villeneuve.id, title: "Dune", year: 2021, genre: "scifi" },
      { directorId: antal.id, title: "Kontroll", year: 2003, genre: "thriller" },
      { directorId: tarantino.id, title: "Pulp Fiction", year: 1994, genre: "drama" },
    ]);
    await Review.bulkCreate([
      { movieId: dune.id, author: "Anna", rating: 5, comment: "Látványos." },
      { movieId: kontroll.id, author: "Bence", rating: 5, comment: "Kultfilm, remek hangulat." },
      { movieId: pulpFiction.id, author: "Csilla", rating: 4, comment: "Nagyon jók a párbeszédek." },
    ]);
  }
}
module.exports = initDatabase;
