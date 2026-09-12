const fs = require("fs");
const path = require("path");

const { matches } = require("./csvReader");

function tossAndMatchWins() {
  const result = {};

  for (const match of matches) {
    const tossWinner = match.toss_winner;
    const matchWinner = match.winner;

    if (tossWinner && matchWinner) {
      if (tossWinner === matchWinner) {
        if (result[tossWinner]) {
          result[tossWinner] = result[tossWinner] + 1;
        } else {
          result[tossWinner] = 1;
        }
      }
    }
  }

  const outputPath = path.join(
    __dirname,
    "../public/output/tossAndMatchWins.json",
  );

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf8");

  return result;
}

console.log(tossAndMatchWins());

module.exports = tossAndMatchWins;
