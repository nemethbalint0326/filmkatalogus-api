const { Director, Movie } = require("../models/associations");
const notFound = (res) =>
  res.status(404).json({ error: "Rendező nem található." });
exports.list = async (req, res) =>
  res.json(await Director.findAll({ order: [["id", "ASC"]] }));
exports.one = async (req, res) => {
  const item = await Director.findByPk(req.validId);
  if (!item) return notFound(res);
  res.json(item);
};
exports.create = async (req, res) => {
  const item = await Director.create(req.validData);
  res.status(201).location(`/api/directors/${item.id}`).json(item);
};
exports.update = async (req, res) => {
  const item = await Director.findByPk(req.validId);
  if (!item) return notFound(res);
  await item.update(req.validData);
  res.json(item);
};
exports.remove = async (req, res) => {
  const item = await Director.findByPk(req.validId);
  if (!item) return notFound(res);
  await item.destroy();
  res.status(204).end();
};
exports.movies = async (req, res) => {
  const director = await Director.findByPk(req.validId);
  if (!director) return notFound(res);
  const items = await Movie.findAll({
    where: { directorId: director.id },
    order: [["id", "ASC"]],
  });
  res.json({ director, items });
};
