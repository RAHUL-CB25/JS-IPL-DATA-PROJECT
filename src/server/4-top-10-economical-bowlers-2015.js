const fs = require("fs");
const path = require("path");

const { matches, deliveries } = require("./csvReader");

function top10EconomicalBowlers(year) {
  const matchesForYear = [];

  for (const match of matches) {
    if (match.season === year) {
      matchesForYear.push(match.id);
    }
  }

  const bowlerStats = {};

  for (const delivery of deliveries) {
    if (matchesForYear.includes(delivery.match_id)) {
      const bowler = delivery.bowler;

      const totalRuns = Number(delivery.total_runs);

      if (bowlerStats[bowler]) {
        bowlerStats[bowler].runs = bowlerStats[bowler].runs + totalRuns;

        bowlerStats[bowler].balls = bowlerStats[bowler].balls + 1;
      } else {
        bowlerStats[bowler] = {
          runs: totalRuns,
          balls: 1,
        };
      }
    }
  }

  const bowlers = [];

  for (const bowler in bowlerStats) {
    const runs = bowlerStats[bowler].runs;
    const balls = bowlerStats[bowler].balls;

    const economy = Number(((runs / balls) * 6).toFixed(2));

    bowlers.push({
      bowler: bowler,
      economy: economy,
    });
  }

  bowlers.sort(function (firstBowler, secondBowler) {
    return firstBowler.economy - secondBowler.economy;
  });

  const top10Bowlers = bowlers.slice(0, 10);

  const outputPath = path.join(
    __dirname,
    "../public/output/top10EconomicalBowlers.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(top10Bowlers, null, 2), "utf8");

  return top10Bowlers;
}

console.log(top10EconomicalBowlers("2015"));

module.exports = top10EconomicalBowlers;
