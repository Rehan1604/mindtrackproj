const prisma = require("../utils/prisma");

exports.getRecommendations = async (userId) => {
  const sessions = await prisma.session.findMany({
    where: { userId },
  });

  if (sessions.length === 0) {
    return ["No data available yet"];
  }

  let totalSkips = 0;
  let totalRewinds = 0;
  let totalCompletion = 0;

  for (let s of sessions) {
    const events = await prisma.event.findMany({
      where: { sessionId: s.id },
    });

    events.forEach((e) => {
      if (e.type === "skip") totalSkips++;
      if (e.type === "rewind") totalRewinds++;
    });

    totalCompletion += s.completion || 0;
  }

  const avgCompletion = totalCompletion / sessions.length;

  const suggestions = [];

  // 🔥 Rules
  if (totalSkips > 5) {
    suggestions.push("You skip frequently → Try shorter or more engaging videos");
  }

  if (totalRewinds > 5) {
    suggestions.push("You rewind often → Content may be too difficult");
  }

  if (avgCompletion < 0.5) {
    suggestions.push("Low completion rate → You might be distracted");
  }

  if (suggestions.length === 0) {
    suggestions.push("Great focus! Keep it up 🔥");
  }

  return suggestions;
};