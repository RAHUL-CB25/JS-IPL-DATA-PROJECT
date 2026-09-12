const fs = require("fs");
const path = require("path");

const { deliveries } = require("./csvReader");

function bestEconomySuperOver() {
  const bowlerStats = {};

  for (const delivery of deliveries) {
    const bowler = delivery.bowler;
    const isSuperOver = delivery.is_super_over;
    const runs = Number(delivery.total_runs);

    if (isSuperOver === "1" && bowler) {
      if (!bowlerStats[bowler]) {
        bowlerStats[bowler] = {
          runs: 0,
          balls: 0,
        };
      }

      bowlerStats[bowler].runs = bowlerStats[bowler].runs + runs;

      bowlerStats[bowler].balls = bowlerStats[bowler].balls + 1;
    }
  }

  let bestBowler = "";
  let bestEconomy = Infinity;

  for (const bowler in bowlerStats) {
    const runs = bowlerStats[bowler].runs;
    const balls = bowlerStats[bowler].balls;

    if (balls > 0) {
      const economy = Number(((runs / balls) * 6).toFixed(2));

      if (economy < bestEconomy) {
        bestEconomy = economy;
        bestBowler = bowler;
      }
    }
  }

  const result = {
    bowler: bestBowler,
    economy: bestEconomy,
  };

  const outputPath = path.join(
    __dirname,
    "../public/output/bestEconomySuperOver.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf8");

  return result;
}

console.log(bestEconomySuperOver());

module.exports = bestEconomySuperOver;
