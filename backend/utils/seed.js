const fs   = require("fs");
const path = require("path");
const { parse } = require("csv-parse");
const Station = require("../models/Station");

async function seedFromCSV() {
  const count = await Station.countDocuments();
  if (count > 0) {
    console.log(`[seed] MongoDB already has ${count} stations — skipping CSV import.`);
    return;
  }

  console.log("[seed] MongoDB is empty — loading stations.csv …");

  const records = [];
  const csvPath = path.join(__dirname, "..", "stations.csv");

  await new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(parse({ columns: true, skip_empty_lines: true, trim: true }))
      .on("data", (row) => {
        records.push({
          index:      parseInt(row[""]),
          station_id: parseInt(row["ID"]),
          freeway:    parseInt(row["Fwy"]),
          direction:  row["Dir"],
          district:   parseInt(row["District"]),
          latitude:   parseFloat(row["Latitude"]),
          longitude:  parseFloat(row["Longitude"]),
        });
      })
      .on("end", resolve)
      .on("error", reject);
  });

  await Station.insertMany(records, { ordered: false });
  console.log(`[seed] ✓ Inserted ${records.length} stations into MongoDB.`);
}

module.exports = seedFromCSV;
