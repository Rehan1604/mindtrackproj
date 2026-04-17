const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analytics.controller");

// 🔹 Session analytics
router.get("/session/:sessionId", analyticsController.getSessionAnalytics);

// 🔹 Peak focus
router.get("/peak-focus/:userId", analyticsController.getPeakFocus);

module.exports = router;