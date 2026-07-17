// Central error handler. Any error passed to next() ends up here.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err.message);

  // Duplicate email (Mongo unique index)
  if (err.code === 11000) {
    return res.status(409).json({ error: "Email is already registered" });
  }
  // Mongoose validation
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  // ML API unreachable
  if (err.code === "ECONNREFUSED") {
    return res.status(503).json({ error: "Prediction service is unavailable" });
  }

  res.status(err.status || 500).json({ error: err.message || "Server error" });
}

module.exports = errorHandler;
