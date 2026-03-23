const express = require("express");
const router  = express.Router();
const Station = require("../models/Station");

// GET /api/stations  — optionally filter by freeway and/or direction
router.get("/stations", async (req, res) => {
  try {
    const filter = {};
    if (req.query.freeway)   filter.freeway   = parseInt(req.query.freeway);
    if (req.query.direction) filter.direction = req.query.direction;

    const stations = await Station.find(filter, { __v: 0 }).lean();
    res.json(stations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/stats
router.get("/stats", async (req, res) => {
  try {
    const total      = await Station.countDocuments();
    const freeways   = await Station.distinct("freeway");
    const directions = await Station.distinct("direction");

    const byFreeway = await Station.aggregate([
      { $group: { _id: "$freeway", count: { $sum: 1 } } },
      { $sort:  { _id: 1 } },
    ]);

    res.json({
      total_stations: total,
      freeways:       freeways.sort((a, b) => a - b),
      directions:     directions.sort(),
      by_freeway:     byFreeway,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/stations/:id
router.get("/stations/:id", async (req, res) => {
  try {
    const s = await Station.findOne({ station_id: parseInt(req.params.id) }).lean();
    if (!s) return res.status(404).json({ error: "Station not found" });
    res.json(s);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
