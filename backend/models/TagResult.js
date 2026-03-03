const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema({
  product: String,
  tags: [String]
});

module.exports = mongoose.model("TagResult", tagSchema);