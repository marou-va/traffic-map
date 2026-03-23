const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema({
  index:      { type: Number, required: true },
  station_id: { type: Number, required: true, unique: true },
  freeway:    { type: Number, required: true },
  direction:  { type: String, required: true },
  district:   { type: Number, required: true },
  latitude:   { type: Number, required: true },
  longitude:  { type: Number, required: true },
});

// Geo index for potential spatial queries
stationSchema.index({ latitude: 1, longitude: 1 });

module.exports = mongoose.model("Station", stationSchema);
