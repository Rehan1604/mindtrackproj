const express = require("express");
const router = express.Router();
const sessionController = require("../controllers/session.controller");

router.post("/start", sessionController.startSession);
router.post("/end", sessionController.endSession);
router.get("/user/:userId", sessionController.getSessionsByUser);

module.exports = router;