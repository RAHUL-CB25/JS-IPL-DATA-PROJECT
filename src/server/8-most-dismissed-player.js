const fs = require("fs");
const path = require("path");

const { deliveries } = require("./csvReader");

function mostDismissedPlayer() {
  const dismissalCount = {};

  for (const delivery of deliveries) {
    const batsman = delivery.batsman;
    const bowler = delivery.bowler;
    const dismissedPlayer = delivery.player_dismissed;

    if (batsman && bowler && dismissedPlayer) {
      if (dismissalCount[bowler]) {
        if (dismissalCount[bowler][batsman]) {
          dismissalCount[bowler][batsman]++;
        } else {
          dismissalCount[bowler][batsman] = 1;
        }
      } else {
        dismissalCount[bowler] = {};
        dismissalCount[bowler][batsman] = 1;
      }
    }
  }

  let highestBowler = "";
  let highestBatsman = "";
  let highestDismissals = 0;

  for (const bowler in dismissalCount) {
    for (const batsman in dismissalCount[bowler]) {
      const dismissals = dismissalCount[bowler][batsman];

      if (dismissals > highestDismissals) {
        highestDismissals = dismissals;
        highestBowler = bowler;
        highestBatsman = batsman;
      }
    }
  }

  const result = {
    bowler: highestBowler,
    batsman: highestBatsman,
    dismissals: highestDismissals,
  };

  const outputPath = path.join(
    __dirname,
    "../public/output/mostDismissedPlayer.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf8");

  return result;
}

console.log(mostDismissedPlayer());

module.exports = mostDismissedPlayer;
