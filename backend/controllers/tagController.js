const TagResult = require("../models/TagResult");
const matchTags = require("../utils/matcher");

exports.generateTags = async (req, res) => {
  const { products, tags } = req.body;

  const matchedResults = matchTags(products, tags);

  await TagResult.insertMany(matchedResults);

  res.json(matchedResults);
};

exports.getAllResults = async (req, res) => {
  const data = await TagResult.find();
  res.json(data);
};