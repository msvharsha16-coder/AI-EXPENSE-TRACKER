const express = require("express");
const router = express.Router();
const { getInsights } = require("../controllers/aiController");

// GET /api/ai/insights
router.get("/insights", getInsights);

module.exports = router;
