//level 1
function countServes() {
  let serves = 0;

  while (serves < 5) {
    serves++;
  }

  return serves;
}

// console.log(countServes());

//level 2
function countAttendance() {
  let players = 0;

  while (players < 12) {
    players++;
  }

  return players;
}

// console.log(countAttendance());
//What would happen if you initialized your counter to 1 instead of 0?
//The output would be the same

//level 3
// const points = [3, 5, 2, 4, 1];

function calculateTotalPoints(pointsArray) {
  let total = 0; //accumulator
  let i = 0; //counter

  while (i < pointsArray.length) {
    total += pointsArray[i];
    i++;
  }
  return total;
}

// console.log(calculateTotalPoints(points));

//level 4
// const attackScores = [3, 1, 4, 2, 5, 1, 3, 4];
//successful if >= 3
function countSuccessfulAttacks(attackScores) {
  let score = 0;
  let i = 0;

  while (i < attackScores.length) {
    if (attackScores[i] >= 3) {
      score++;
    }
    i++;
  }

  return score;
}

// console.log(countSuccessfulAttacks(attackScores));
//Why should counter++ be placed inside the if statement rather than directly inside the while loop?
//because if its just inside the while loop, it would add score regardless if it or it did not met the requirements
const points = [3, 1, 4, 2, 5, 1, 3, 4];
//level 5
function calculateSuccessfulPoints(points) {
  let score = 0;
  let i = 0;

  while (i < points.length) {
    if (points[i] >= 3) {
      score += points[i];
    }
    i++;
  }

  return score;
}

// console.log(calculateSuccessfulPoints(points));
/*
Why would score++ be incorrect for this challenge?
becuase score++ will just increase the score by 1


Should the accumulator update inside or outside the if statement? Why?
inside. so it follows the requirement to accumulate the score if the condition is met


Should the index counter update inside or outside the if statement? Why?
outside the if statement but inside the while loop. so that the loop continues with each item, it only needs to increase once every iteration, not controlled by the if statement 
*/

//level 6
const attackScores = [3, 1, 4, 2, 5, 1, 3, 4];
function analyzeAttacks(attackScores) {
  let successfulAttacks = 0;
  let failedAttacks = 0;
  let totalSuccessfulPoints = 0;

  let i = 0;
  while (i < attackScores.length) {
    if (attackScores[i] >= 3) {
      successfulAttacks++;
      totalSuccessfulPoints += attackScores[i];
    } else if (attackScores[i] < 3) {
      failedAttacks++;
    }
    i++;
  }

  return {
    successfulAttacks,
    failedAttacks,
    totalSuccessfulPoints,
  };
}
// console.log(analyzeAttacks(attackScores));

//level 7
// const players = [
//   {
//     name: "Ivan",
//     position: "Setter",
//     points: [2, 3, 1, 4],
//   },
//   {
//     name: "Brian",
//     position: "Outside Hitter",
//     points: [5, 3, 4, 2],
//   },
//   {
//     name: "Gab",
//     position: "Middle Blocker",
//     points: [3, 3, 2, 5],
//   },
// ];

function analyzeTeam(players) {
  let totalPlayers = 0;
  let totalPoints = 0;
  let playersWithFiveOrMorePoints = 0;

  while (totalPlayers < players.length) {
    let indivTotalPoints = 0;
    for (let i = 0; i < players[totalPlayers].points.length; i++) {
      totalPoints += players[totalPlayers].points[i];
      indivTotalPoints += players[totalPlayers].points[i];
    }
    if (indivTotalPoints >= 5) {
      playersWithFiveOrMorePoints++;
    }
    totalPlayers++;
  }

  return {
    totalPlayers,
    totalPoints,
    playersWithFiveOrMorePoints,
  };
}

// console.log(analyzeTeam(players));

//level 8
// const players = [
//   {
//     name: "Ivan",
//     position: "Setter",
//     attacks: [3, 1, 4, 2],
//   },
//   {
//     name: "Brian",
//     position: "Outside Hitter",
//     attacks: [5, 3, 4, 2],
//   },
//   {
//     name: "Gab",
//     position: "Middle Blocker",
//     attacks: [2, 1, 3, 1],
//   },
// ];

function generatePlayerReport(players) {
  let report = [];

  for (let i = 0; i < players.length; i++) {
    let sucessfulPoint = 0; //sum of all successful attacks
    let totalPoints = 0; //sum of all attack scores
    let totalAttacks = 0; //number of attacks
    let successfulAttacks = 0; //no. of attacks with a score of  3 or higher
    for (let j = 0; j < players[i].attacks.length; j++) {
      totalAttacks++;
      totalPoints += players[i].attacks[j];
      if (players[i].attacks[j] >= 3) {
        successfulAttacks++;
        sucessfulPoint += players[i].attacks[j];
      }
    }
    report.push({
      name: players[i].name,
      position: players[i].position,
      totalAttacks,
      successfulAttacks,
      totalPoints,
      sucessfulPoint,
    });
  }

  return report;
}

// console.log(generatePlayerReport(players));

//level 9
function analyzeTournament(matches) {
  let totalMatches = 0; //no. of matches played
  let totalSets = 0; // no. of sets played accross all matches
  let totalPoints = 0; //sum of all points across all sets
  let winningSets = 0; //no. of sets won (>= 25)
  let totalWinningPoints = 0; //sum of points from winning sets only
  for (let i = 0; i < matches.length; i++) {
    totalMatches++;
    for (let j = 0; j < matches[i].sets.length; j++) {
      totalSets++;
      totalPoints += matches[i].sets[j];
      if (matches[i].sets[j] >= 25) {
        winningSets++;
        totalWinningPoints += matches[i].sets[j];
      }
    }
  }
  return {
    totalMatches,
    totalSets,
    totalPoints,
    winningSets,
    totalWinningPoints,
  };
}

// const matches = [
//   {
//     opponent: "Team A",
//     sets: [25, 22, 25],
//   },
//   {
//     opponent: "Team B",
//     sets: [18, 25, 20],
//   },
//   {
//     opponent: "Team C",
//     sets: [25, 25, 23],
//   },
// ];

// console.log(analyzeTournament(matches));

//level 10
function analyzeSeason(matches) {
  let totalMatches = 0; // no. of matches played
  let totalPlayers = 0; // total player appearances across all matches
  let totalAttacks = 0; //no. of attacks attempted
  let totalPoints = 0; // sum of all attack scores
  let successfulAttacks = 0; // number of attack scores scoring 3 or higher
  let succesfulPoints = 0; // sum of successful attack scores
  let highPerformers = 0;
  let lowPerformers = 0;

  let playerReports = [];

  for (let i = 0; i < matches.length; i++) {
    totalMatches++;

    for (let j = 0; j < matches[i].players.length; j++) {
      let indivTotalAttacks = 0;
      let indivSuccessfulAttacks = 0;
      let indivTotalPoints = 0;
      let indivSuccessfulPoints = 0;

      totalPlayers++;
      for (let k = 0; k < matches[i].players[j].attacks.length; k++) {
        totalAttacks++;
        totalPoints += matches[i].players[j].attacks[k];

        indivTotalAttacks++;
        indivTotalPoints += matches[i].players[j].attacks[k];
        if (matches[i].players[j].attacks[k] >= 3) {
          successfulAttacks++;
          succesfulPoints += matches[i].players[j].attacks[k];
          indivSuccessfulAttacks++;
          indivSuccessfulPoints += matches[i].players[j].attacks[k];
        }
      }
      playerReports.push({
        name: matches[i].players[j].name,
        position: matches[i].players[j].position,
        opponent: matches[i].opponent,
        totalAttacks: indivTotalAttacks,
        successfulAttacks: indivSuccessfulAttacks,
        totalPoints: indivTotalPoints,
        succesfulPoints: indivSuccessfulPoints,
      });
      if (indivTotalPoints >= 10) {
        highPerformers++;
      } else {
        lowPerformers++;
      }
    }
  }

  return {
    //seasonStatistics - object

    seasonStatistics: {
      totalMatches,
      totalPlayers,
      totalAttacks,
      totalPoints,
      successfulAttacks,
      succesfulPoints,
    },

    //playerReports - array
    playerReports,
    //performanceClassification - object
    performanceClassification: {
      highPerformers,
      lowPerformers,
    },
  };
}
const matches = [
  {
    opponent: "Team A",
    players: [
      {
        name: "Ivan",
        position: "Setter",
        attacks: [3, 1, 4, 2],
      },
      {
        name: "Brian",
        position: "Outside Hitter",
        attacks: [5, 3, 4, 2],
      },
    ],
  },
  {
    opponent: "Team B",
    players: [
      {
        name: "Ivan",
        position: "Setter",
        attacks: [2, 3, 1, 4],
      },
      {
        name: "Gab",
        position: "Middle Blocker",
        attacks: [3, 3, 2, 5],
      },
    ],
  },
];

console.log(analyzeSeason(matches));
