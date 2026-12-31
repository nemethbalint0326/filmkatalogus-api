const { Sequelize } = require("sequelize");
const fs = require("node:fs");
const path = require("node:path");
const storage =
  process.env.DB_FILE || path.join(__dirname, "../../data/movies.sqlite");
if (storage !== ":memory:")
  fs.mkdirSync(path.dirname(storage), { recursive: true });
const sequelize = new Sequelize({ dialect: "sqlite", storage, logging: false });
module.exports = sequelize;
