const express = require("express");
const router = express.Router();
const { askAI, savePrompt } = require("../Controllers/AiController");

router.post("/ask-ai", askAI);
router.post("/save", savePrompt);

module.exports = router;