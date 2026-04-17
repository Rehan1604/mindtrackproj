const prisma = require("../utils/prisma");
const analyticsService = require("./analytics.service");
const recommendationService = require("./recommendation.service");

exports.getDashboard = async (userId) => {
  const sessions = await prisma.session.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  // 🔹 Summary
  let totalWatchTime = 0;
  let totalScore = 0;

  sessions.forEach((s) => {
    totalWatchTime += s.watchTime || 0;
    totalScore += s.attentionScore || 0;
  });

  const summary = {
    totalSessions: sessions.length,
    totalWatchTime,
    avgAttention:
      sessions.length > 0 ? totalScore / sessions.length : 0,
  };

  // 🔹 Peak focus
  const peakFocus = await analyticsService.getPeakFocusTime(userId);

  // 🔹 Recommendations
  const recommendations = await recommendationService.getRecommendations(userId);

  return {
    summary,
    peakFocus,
    recommendations,
    sessions,
  };
};