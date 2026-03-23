const express  = require("express");
const mongoose = require("mongoose");
const cors     = require("cors");
const seedFromCSV = require("./utils/seed");
const stationsRouter = require("./routes/stations");

const app  = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/traffic_db";

app.use(cors());
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────────────
app.use("/api", stationsRouter);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mongo:  mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: process.uptime().toFixed(1) + "s",
  });
});

// ── MongoDB connection + seed ────────────────────────────────────────────────
async function start() {
  try {
    console.log(`[server] Connecting to MongoDB at ${MONGO_URI} …`);
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
    });
    console.log("[server] ✓ MongoDB connected.");

    await seedFromCSV();

    app.listen(PORT, () =>
      console.log(`[server] ✓ API listening on http://0.0.0.0:${PORT}`)
    );
  } catch (err) {
    console.error("[server] ✗ Startup failed:", err.message);
    process.exit(1);
  }
}

start();
