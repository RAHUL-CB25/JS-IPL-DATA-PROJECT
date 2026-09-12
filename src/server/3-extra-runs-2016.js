const fs = require("fs");
const path = require("path");

const { matches, deliveries } = require("./csvReader");

function extraRuns(year) {
  const matchesForYear = [];

  for (const match of matches) {
    if (match.season === year) {
      matchesForYear.push(match.id);
    }
  }

  const extraRuns = {};

  for (const delivery of deliveries) {
    const matchId = delivery.match_id;
    const bowlingTeam = delivery.bowling_team;
    const runs = Number(delivery.extra_runs);

    if (matchesForYear.includes(matchId)) {
      if (extraRuns[bowlingTeam]) {
        extraRuns[bowlingTeam] = extraRuns[bowlingTeam] + runs;
      } else {
        extraRuns[bowlingTeam] = runs;
      }
    }
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/extraRuns2016.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(extraRuns, null, 2), "utf8");

  return extraRuns;
}

console.log(extraRuns("2016"));

module.exports = extraRuns;
