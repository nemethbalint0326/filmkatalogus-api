const { Op, fn, col, where } = require("sequelize");
const { Director, Movie, Review } = require("../models/associations");
const includeDirector = { model: Director, as: "director", attributes: ["id", "name"] };
const findMovie = (id) => Movie.findByPk(id, { include: [includeDirector] });
const notFound = (res) => res.status(404).json({ error: "Film nem található." });
const badDirector = (res) =>
  res.status(400).json({
    error: "Érvénytelen kérés.",
    details: [{ field: "directorId", message: "A directorId nem létező rendezőre mutat." }],
  });
exports.list = async (req, res) => {
  const { q, genre, directorId, sort, order, page, limit } = req.validQuery;
  const conditions = [];
  if (q) conditions.push(where(fn("instr", fn("lower", col("title")), q.toLowerCase()), Op.gt, 0));
  if (genre) conditions.push({ genre });
  if (directorId) conditions.push({ directorId });
  const { count, rows } = await Movie.findAndCountAll({
    where: { [Op.and]: conditions },
    include: [includeDirector],
    order: [[sort, order.toUpperCase()], ["id", "ASC"]],
    limit,
    offset: (page - 1) * limit,
  });
  res.json({ items: rows, total: count, page, limit, pages: Math.ceil(count / limit) });
};
exports.one = async (req, res) => {
  const item = await findMovie(req.validId);
  if (!item) return notFound(res);
  res.json(item);
};
exports.create = async (req, res) => {
  if (!(await Director.findByPk(req.validData.directorId))) return badDirector(res);
  const item = await Movie.create(req.validData);
  res.status(201).location(`/api/movies/${item.id}`).json(await findMovie(item.id));
};
exports.update = async (req, res) => {
  const item = await Movie.findByPk(req.validId);
  if (!item) return notFound(res);
  if (!(await Director.findByPk(req.validData.directorId))) return badDirector(res);
  await item.update(req.validData);
  res.json(await findMovie(item.id));
};
exports.remove = async (req, res) => {
  const item = await Movie.findByPk(req.validId);
  if (!item) return notFound(res);
  await item.destroy();
  res.status(204).end();
};
exports.reviews = async (req, res) => {
  const movie = await findMovie(req.validId);
  if (!movie) return notFound(res);
  const items = await Review.findAll({ where: { movieId: movie.id }, order: [["id", "ASC"]] });
  res.json({ movie, items });
};
