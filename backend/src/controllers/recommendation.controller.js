const recommendationService = require("../services/recommendation.service");

exports.getUserRecommendations = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);

    const data = await recommendationService.getRecommendations(userId);

    res.json({
      recommendations: data,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};