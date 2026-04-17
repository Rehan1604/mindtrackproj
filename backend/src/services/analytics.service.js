const prisma = require("../utils/prisma");

// 🔥 Attention Score
exports.getAttentionScore = async (sessionId) => {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    throw new Error("Session not found");
  }

  const events = await prisma.event.findMany({
    where: { sessionId },
  });

  let pauses = 0;
  let skips = 0;
  let rewinds = 0;

  events.forEach((e) => {
    if (e.type === "pause") pauses++;
    if (e.type === "skip") skips++;
    if (e.type === "rewind") rewinds++;
  });

  const watchTime = session.watchTime || 0;

  const score =
    watchTime - pauses * 2 - skips * 3 + rewinds * 1;

  return {
    score,
    breakdown: { pauses, skips, rewinds, watchTime },
  };
};


// 🔥 Heatmap
exports.getHeatmap = async (sessionId) => {
  const events = await prisma.event.findMany({
    where: { sessionId },
  });

  const segmentSize = 10;
  const heatmap = {};

  events.forEach((e) => {
    const segment = Math.floor(e.timestamp / segmentSize);

    if (!heatmap[segment]) {
      heatmap[segment] = {
        interactions: 0,
        pause: 0,
        rewind: 0,
        skip: 0,
      };
    }

    heatmap[segment].interactions++;

    if (e.type === "pause") heatmap[segment].pause++;
    if (e.type === "rewind") heatmap[segment].rewind++;
    if (e.type === "skip") heatmap[segment].skip++;
  });

  return heatmap;
};


// 🔥 Drop-off
exports.getDropOff = async (sessionId) => {
  const events = await prisma.event.findMany({
    where: { sessionId },
  });

  if (events.length === 0) return null;

  const lastEvent = events.reduce((max, e) =>
    e.timestamp > max.timestamp ? e : max
  );

  return {
    dropOffPoint: lastEvent.timestamp,
  };
};


// 🔥 Peak Focus
exports.getPeakFocusTime = async (userId) => {
  const sessions = await prisma.session.findMany({
    where: { userId },
  });

  if (sessions.length === 0) return null;

  const hourMap = {};

  sessions.forEach((s) => {
    const hour = new Date(s.startTime).getHours();

    if (!hourMap[hour]) {
      hourMap[hour] = {
        totalScore: 0,
        count: 0,
      };
    }

    hourMap[hour].totalScore += s.attentionScore || 0;
    hourMap[hour].count += 1;
  });

  let bestHour = null;
  let maxScore = -Infinity;

  for (let hour in hourMap) {
    const avg = hourMap[hour].totalScore / hourMap[hour].count;

    if (avg > maxScore) {
      maxScore = avg;
      bestHour = hour;
    }
  }

  return {
    bestHour,
    avgScore: maxScore,
  };
};