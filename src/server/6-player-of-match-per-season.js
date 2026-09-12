const fs = require("fs");
const path = require("path");

const { matches } = require("./csvReader");

function playerOfMatchPerSeason() {
  const playerAwards = {};

  for (const match of matches) {
    const season = match.season;
    const player = match.player_of_match;

    if (season && player) {
      if (!playerAwards[season]) {
        playerAwards[season] = {};
      }

      if (!playerAwards[season][player]) {
        playerAwards[season][player] = 1;
      } else {
        playerAwards[season][player]++;
      }
    }
  }

  const result = {};

  for (const season in playerAwards) {
    let highestPlayer = "";
    let highestAwards = 0;

    for (const player in playerAwards[season]) {
      const awards = playerAwards[season][player];

      if (awards > highestAwards) {
        highestAwards = awards;
        highestPlayer = player;
      }
    }

    result[season] = {
      player: highestPlayer,
      awards: highestAwards,
    };
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/playerOfMatchPerSeason.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf8");

  return result;
}

console.log(playerOfMatchPerSeason());

module.exports = playerOfMatchPerSeason;
