// Wraps an async route handler so we don't repeat try/catch everywhere.
// Any thrown error is passed to Express' error middleware.
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
