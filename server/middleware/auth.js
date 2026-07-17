const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protects routes: requires a valid "Authorization: Bearer <token>" header.
async function protect(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Not authorised, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) return res.status(401).json({ error: "User no longer exists" });
    next();
  } catch {
    return res.status(401).json({ error: "Not authorised, invalid token" });
  }
}

module.exports = protect;
