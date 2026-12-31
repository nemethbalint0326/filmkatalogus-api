const { Movie, Review } = require("../models/associations");
const includeMovie = { model: Movie, as: "movie", attributes: ["id", "title"] };
const findReview = (id) => Review.findByPk(id, { include: [includeMovie] });
const notFound = (res) => res.status(404).json({ error: "Értékelés nem található." });
const badMovie = (res) =>
  res.status(400).json({
    error: "Érvénytelen kérés.",
    details: [{ field: "movieId", message: "A movieId nem létező filmre mutat." }],
  });
exports.list = async (req, res) =>
  res.json(await Review.findAll({ include: [includeMovie], order: [["id", "ASC"]] }));
exports.one = async (req, res) => {
  const item = await findReview(req.validId);
  if (!item) return notFound(res);
  res.json(item);
};
exports.create = async (req, res) => {
  if (!(await Movie.findByPk(req.validData.movieId))) return badMovie(res);
  const item = await Review.create(req.validData);
  res.status(201).location(`/api/reviews/${item.id}`).json(await findReview(item.id));
};
exports.update = async (req, res) => {
  const item = await Review.findByPk(req.validId);
  if (!item) return notFound(res);
  if (!(await Movie.findByPk(req.validData.movieId))) return badMovie(res);
  await item.update(req.validData);
  res.json(await findReview(item.id));
};
exports.remove = async (req, res) => {
  const item = await Review.findByPk(req.validId);
  if (!item) return notFound(res);
  await item.destroy();
  res.status(204).end();
};
