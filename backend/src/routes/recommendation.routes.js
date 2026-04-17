const express = require("express");
const router = express.Router();
const recommendationController = require("../controllers/recommendation.controller");

router.get("/:userId", recommendationController.getUserRecommendations);

module.exports = router;