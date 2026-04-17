const analyticsService = require("../services/analytics.service");

// 🔥 Session Analytics (attention + heatmap + dropoff)
exports.getSessionAnalytics = async (req, res) => {
  try {
    const sessionId = parseInt(req.params.sessionId);

    const attention = await analyticsService.getAttentionScore(sessionId);
    const heatmap = await analyticsService.getHeatmap(sessionId);
    const dropOff = await analyticsService.getDropOff(sessionId);

    res.json({
      attention,
      heatmap,
      dropOff,
    });

  } catch (err) {
    if (err.message === "Session not found") {
      return res.status(404).json({ error: err.message });
    }

    res.status(500).json({ error: err.message });
  }
};

// 🔥 Peak Focus Controller
exports.getPeakFocus = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);

    const data = await analyticsService.getPeakFocusTime(userId);

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};