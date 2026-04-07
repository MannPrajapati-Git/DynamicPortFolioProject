const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    percent: { type: String, required: true },  // e.g. "90%"
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
