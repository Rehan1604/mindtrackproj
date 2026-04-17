const dashboardService = require("../services/dashboard.service");

exports.getDashboard = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);

    const data = await dashboardService.getDashboard(userId);

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};