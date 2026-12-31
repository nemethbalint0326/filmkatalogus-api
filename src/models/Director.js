const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Director = sequelize.define(
  "Director",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING, allowNull: false, defaultValue: "" },
  },
  { tableName: "directors", timestamps: false },
);
module.exports = Director;
