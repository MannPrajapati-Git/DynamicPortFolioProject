const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    duration: { type: String, required: true },
    responsibilities: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
