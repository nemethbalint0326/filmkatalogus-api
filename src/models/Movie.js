const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const GENRES = ["drama", "comedy", "scifi", "thriller", "animation"];
const Movie = sequelize.define(
  "Movie",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    directorId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    genre: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "drama",
      validate: { isIn: [GENRES] },
    },
  },
  { tableName: "movies", timestamps: false, underscored: true },
);
Movie.GENRES = GENRES;
module.exports = Movie;
