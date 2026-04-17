require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
const sessionRoutes = require("./routes/session.routes");
const eventRoutes = require("./routes/event.routes");
const recommendationRoutes = require("./routes/recommendation.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const authRoutes = require("./routes/auth.routes");
const authMiddleware = require("./middleware/auth.middleware"); // ✅ FIXED

app.use("/api/auth", authRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/dashboard", dashboardRoutes);

// 🔐 Protected test route
app.get("/api/secure", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route",
    userId: req.userId,
  });
});

// test route
app.get("/", (req, res) => {
  res.send("MindTrack API running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});