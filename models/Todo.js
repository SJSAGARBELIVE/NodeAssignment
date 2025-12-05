const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: { type: String, required: true },
  description: String,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Todo", todoSchema);
