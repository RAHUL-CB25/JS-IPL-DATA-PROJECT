const fs = require("fs");
const path = require("path");

const matchesPath = path.join(__dirname, "../data/matches.csv");
const deliveriesPath = path.join(__dirname, "../data/deliveries.csv");

function readCsv(filePath) {
  const data = fs.readFileSync(filePath, "utf8");

  const lines = data.trim().split("\n");
  const headers = lines[0].split(",");

  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",");
    const row = {};

    for (let j = 0; j < headers.length; j++) {
      row[headers[j]] = values[j];
    }

    rows.push(row);
  }

  return rows;
}

const matches = readCsv(matchesPath);
const deliveries = readCsv(deliveriesPath);

module.exports = {
  matches,
  deliveries,
};
