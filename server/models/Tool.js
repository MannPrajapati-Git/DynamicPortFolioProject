const mongoose = require("mongoose");

const toolSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tool", toolSchema);
