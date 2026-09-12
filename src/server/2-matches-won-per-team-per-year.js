const fs = require("fs");
const path = require("path");

const { matches } = require("./csvReader");

function matchesWonPerTeamPerYear() {
  const matchesWon = {};

  for (const match of matches) {
    const season = match.season;
    const winner = match.winner;

    if (season && winner) {
      if (matchesWon[season]) {
        if (matchesWon[season][winner]) {
          matchesWon[season][winner] = matchesWon[season][winner] + 1;
        } else {
          matchesWon[season][winner] = 1;
        }
      } else {
        matchesWon[season] = {};
        matchesWon[season][winner] = 1;
      }
    }
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/matchesWonPerTeamPerYear.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(matchesWon, null, 2), "utf8");

  return matchesWon;
}

console.log(matchesWonPerTeamPerYear());

module.exports = matchesWonPerTeamPerYear;
