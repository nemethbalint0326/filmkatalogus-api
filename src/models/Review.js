const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Review = sequelize.define(
  "Review",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    movieId: { type: DataTypes.INTEGER, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false },
    comment: { type: DataTypes.STRING, allowNull: false, defaultValue: "" },
  },
  { tableName: "reviews", timestamps: false, underscored: true },
);
module.exports = Review;
