const prisma = require("../utils/prisma");

exports.trackEvent = async (req, res) => {
  try {
    const { sessionId, type, timestamp } = req.body;

    const event = await prisma.event.create({
      data: {
        sessionId,
        type,        // play, pause, rewind, skip
        timestamp,   // in seconds
      },
    });

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};