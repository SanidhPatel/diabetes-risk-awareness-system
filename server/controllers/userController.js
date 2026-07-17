const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

// PUT /api/users/profile - update the logged-in user's name / email.
const updateProfile = asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  if (name) req.user.name = name;
  if (email) req.user.email = email;
  await req.user.save();
  res.json({ user: req.user.toSafeObject() });
});

module.exports = { updateProfile };
