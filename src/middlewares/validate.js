function fail(res, issues) {
  return res.status(400).json({
    error: "Érvénytelen kérés.",
    details: issues.map((issue) => ({
      field: issue.path.join(".") || undefined,
      message: issue.message,
    })),
  });
}
exports.body = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) return fail(res, result.error.issues);
  req.validData = result.data;
  next();
};
exports.query = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);
  if (!result.success) return fail(res, result.error.issues);
  req.validQuery = result.data;
  next();
};
exports.id = (req, res, next) => {
  const raw = req.params.id;
  const id = Number(raw);
  if (!/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(id))
    return fail(res, [{ path: ["id"], message: "Az id pozitív egész szám legyen." }]);
  req.validId = id;
  next();
};
