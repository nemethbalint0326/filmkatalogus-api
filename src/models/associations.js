const Director = require("./Director");
const Movie = require("./Movie");
const Review = require("./Review");
Director.hasMany(Movie, {
  as: "movies",
  foreignKey: "directorId",
  onDelete: "CASCADE",
});
Movie.belongsTo(Director, { as: "director", foreignKey: "directorId" });
Movie.hasMany(Review, {
  as: "reviews",
  foreignKey: "movieId",
  onDelete: "CASCADE",
});
Review.belongsTo(Movie, { as: "movie", foreignKey: "movieId" });
module.exports = { Director, Movie, Review };
