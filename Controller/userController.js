const User = require("../models/User.js");

exports.profile = async (req, res) => {
  const user = await User.findById(req.user).select("name email");
  res.json(user);
};
