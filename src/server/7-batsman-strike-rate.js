const fs = require("fs");
const path = require("path");

const { matches, deliveries } = require("./csvReader");

function batsmanStrikeRate() {
  const matchSeasons = {};

  for (const match of matches) {
    matchSeasons[match.id] = match.season;
  }

  const batsmanStats = {};

  for (const delivery of deliveries) {
    const season = matchSeasons[delivery.match_id];
    const batsman = delivery.batsman;

    if (season && batsman) {
      if (!batsmanStats[season]) {
        batsmanStats[season] = {};
      }

      if (!batsmanStats[season][batsman]) {
        batsmanStats[season][batsman] = {
          runs: 0,
          balls: 0,
        };
      }

      batsmanStats[season][batsman].runs =
        batsmanStats[season][batsman].runs + Number(delivery.batsman_runs);

      batsmanStats[season][batsman].balls =
        batsmanStats[season][batsman].balls + 1;
    }
  }

  const result = {};

  for (const season in batsmanStats) {
    result[season] = {};

    for (const batsman in batsmanStats[season]) {
      const runs = batsmanStats[season][batsman].runs;
      const balls = batsmanStats[season][batsman].balls;

      if (balls > 0) {
        const strikeRate = Number(((runs / balls) * 100).toFixed(2));

        result[season][batsman] = strikeRate;
      }
    }
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/batsmanStrikeRate.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf8");

  return result;
}

console.log(batsmanStrikeRate());

module.exports = batsmanStrikeRate;
