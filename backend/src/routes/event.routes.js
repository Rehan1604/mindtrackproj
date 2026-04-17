const express = require("express");
const router = express.Router();
const eventController = require("../controllers/event.controller");

router.post("/track", eventController.trackEvent);

module.exports = router;