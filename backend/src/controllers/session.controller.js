const prisma = require("../utils/prisma");

// 🔥 Start Session
exports.startSession = async (req, res) => {
  try {
    const { userId, videoId } = req.body;

    const session = await prisma.session.create({
      data: {
        userId,
        videoId,
        startTime: new Date(),
      },
    });

    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔥 End Session + Store Attention Score
exports.endSession = async (req, res) => {
  try {
    const { sessionId, watchTime, completion } = req.body;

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

    const score =
      watchTime - pauses * 2 - skips * 3 + rewinds * 1;

    const session = await prisma.session.update({
      where: { id: sessionId },
      data: {
        endTime: new Date(),
        watchTime,
        completion,
        attentionScore: score, // 🔥 stored
      },
    });

    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSessionsByUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const sessions = await prisma.session.findMany({
      where: { userId },
      include: { video: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};