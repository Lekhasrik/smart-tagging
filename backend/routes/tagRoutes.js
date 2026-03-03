const express = require("express");
const router = express.Router();
const { generateTags, getAllResults } = require("../controllers/tagController");

router.post("/generate", generateTags);
router.get("/all", getAllResults);

module.exports = router;