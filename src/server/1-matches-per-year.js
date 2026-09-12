const fs = require("fs");
const path = require("path");

const { matches } = require("./csvReader");

function matchesPerYear() {
  const matchesCount = {};

  for (const match of matches) {
    const season = match.season;

    if (season) {
      if (matchesCount[season]) {
        matchesCount[season] = matchesCount[season] + 1;
      } else {
        matchesCount[season] = 1;
      }
    }
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/matchesPerYear.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(matchesCount, null, 2), "utf8");

  return matchesCount;
}

console.log(matchesPerYear());

module.exports = matchesPerYear;
