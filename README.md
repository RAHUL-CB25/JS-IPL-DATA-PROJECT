# JS IPL Data Project

JavaScript data project based on IPL `matches.csv` and `deliveries.csv`.

The project processes IPL data and generates JSON output files for different data analysis problems.

## Technology Used

- JavaScript
- Node.js
- File System (`fs`)
- Path (`path`)
- CSV
- JSON

## Problems Solved

1. Number of matches played per year
2. Number of matches won per team per year
3. Extra runs conceded per team in 2016
4. Top 10 economical bowlers in 2015
5. Number of times each team won the toss and the match
6. Player with the highest Player of the Match awards for each season
7. Batsman strike rate for each season
8. Highest number of times one player was dismissed by another player
9. Bowler with the best economy in Super Overs

## Project Structure

```text
js-ipl-data-project/
├── src/
│   ├── server/
│   │   ├── csvReader.js
│   │   ├── 1-matches-per-year.js
│   │   ├── 2-matches-won-per-team-per-year.js
│   │   ├── 3-extra-runs-2016.js
│   │   ├── 4-top-10-economical-bowlers-2015.js
│   │   ├── 5-toss-and-match-wins.js
│   │   ├── 6-player-of-match-per-season.js
│   │   ├── 7-batsman-strike-rate.js
│   │   ├── 8-most-dismissed-player.js
│   │   └── 9-best-economy-super-over.js
│   │
│   ├── data/
│   │   ├── matches.csv
│   │   └── deliveries.csv
│   │
│   └── public/
│       └── output/
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## How to Clone

```bash
git clone <your-gitlab-repository-url>
cd js-ipl-data-project
```

Install dependencies:

```bash
npm install
```

## How to Run

Run each problem separately:

```bash
node src/server/1-matches-per-year.js
node src/server/2-matches-won-per-team-per-year.js
node src/server/3-extra-runs-2016.js
node src/server/4-top-10-economical-bowlers-2015.js
node src/server/5-toss-and-match-wins.js
node src/server/6-player-of-match-per-season.js
node src/server/7-batsman-strike-rate.js
node src/server/8-most-dismissed-player.js
node src/server/9-best-economy-super-over.js
```
The generated JSON files are stored in:
```text
src/public/output/
```

