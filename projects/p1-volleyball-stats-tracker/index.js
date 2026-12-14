const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const stats = {
  blocks: 0,
  digs: 0,
  serves: 0,
  sets: 0,
  spikes: 0,
};

const blockStats = {
  totalKills: 0,
  totalErrors: 0,
  totalAttempts: 0,
};

//menu function
function showMenu() {
  console.log(`

    Volleyball Statistics Tracker
    1. Overall Stats
    2. Enter Stats
    3. Analyze Stats
    4. Exit

        `);
  rl.question("Select an option: ", (option) => {
    switch (option) {
      case "1":
        viewOverallStats();
        break;
      case "2":
        enterStats();
        break;
      case "3":
        analyzeStats();
        break;
      case "4":
        console.log("See you again!");
        rl.close();
        break;
      default:
        console.log("Invalid input. Please try again.");
        showMenu();
        break;
    }
  });
}

function viewOverallStats() {
  console.log(`
    Your Overall Statistics:
    Blocks: ${stats["blocks"]}
    Digs: ${stats["digs"]}
    Serves: ${stats["serves"]}
    Sets: ${stats["sets"]}
    Spike: ${stats["spikes"]}
    `);
  rl.question("Enter '0' to go back to main menu: ", (input) => {
    if (input === "0") {
      showMenu();
      return;
    } else {
      console.log("Invalid input. Please try again");
      viewOverallStats();
      return;
    }
  });
}

function enterBlocks() {
  rl.question("Enter stats: ", (numberOfBlocks) => {
    stats.blocks = numberOfBlocks;
    console.log("Success!");
    showMenu();
    return;
  });
}

function enterDigs() {
  rl.question("Enter stats: ", (numberOfDigs) => {
    stats.digs = numberOfDigs;
    console.log("Success!");
    showMenu();
    return;
  });
}
function enterServes() {
  rl.question("Enter serves: ", (numberOfServes) => {
    stats.serves = numberOfServes;
    console.log("Success!");
    showMenu();
    return;
  });
}
function enterSets() {
  rl.question("Enter stats: ", (numberOfSets) => {
    stats.sets = numberOfSets;
    console.log("Success!");
    showMenu();
    return;
  });
}
function enterSpikes() {
  rl.question("Enter stats: ", (numberOfSpikes) => {
    stats.spikes = numberOfSpikes;
    console.log("Success!");
    showMenu();
    return;
  });
}

function analyzeBlocks() {
  rl.question("Enter total kills: ", (kills) => {
    rl.question("Enter total errors: ", (errors) => {
      rl.question("Enter total attempts: ", (attempts) => {
        const numberOfKills = Number(kills);
        const numberOfErrors = Number(errors);
        const numberOfAttempts = Number(attempts);

        //(block kills - block errors) / total blocks x 100
        const blockEfficiency =
          ((numberOfKills - numberOfErrors) / numberOfAttempts) * 100;
        console.log(`Block efficiency: ${blockEfficiency}%`);
        rl.question(`Enter '0' to exit: `, (input) => {
          if (input === "0") {
            analyzeStats();
            return;
          }
        });
      });
    });
  });
}

function analyzeDigs() {
  //(successful digs / (successful digs + error digs)) x 100
  console.log();
  rl.question("Successful digs: ", (successfulDigs) => {
    rl.question("Total attempts: ", (totalDigs) => {
      const diggingEfficiency = (successfulDigs / totalDigs) * 100;
      console.log(`Digging effiency: ${diggingEfficiency}%`);
      rl.question(`Enter '0' to exit: `, (input) => {
        if (input === "0") {
          analyzeStats();
          return;
        }
      });
    });
  });
}

function analyzeServes() {
  //formula: (aces - errors / attempts )x100
  rl.question("Aces: ", (aces) => {
    rl.question("Errors: ", (errors) => {
      rl.question("Total attemps: ", (totalAttempts) => {
        const servingEfficiency = ((aces - errors) / totalAttempts) * 100;
        console.log(`Serving efficiency: ${servingEfficiency}%`);
        rl.question(`Enter '0' to exit: `, (input) => {
          if (input === "0") {
            analyzeStats();
            return;
          }
        });
      });
    });
  });
}

function enterStats() {
  console.log(`
    1. Blocks
    2. Digs
    3. Serves
    4. Sets
    5. Spikes
    6. Exit`);
  rl.question("Which stats to update? ", (choice) => {
    switch (choice) {
      case "1":
        enterBlocks();
        break;
      case "2":
        enterDigs();
        break;
      case "3":
        enterServes();
        break;
      case "4":
        enterSets();
        break;
      case "5":
        enterSpikes;
        break;
      case "6":
        showMenu();
        break;
      default:
        console.log("Invalid. Try again.");
        enterStats;
        break;
    }
  });
}

function analyzeStats() {
  console.log(`
    Which stats to analyze?

    1. Block
    2. Digs
    3. Serves
    0. Exit
    `);
  rl.question("Enter Choice: ", (choice) => {
    switch (choice) {
      case "1":
        analyzeBlocks();
        break;
      case "2":
        analyzeDigs();
        break;
      case "3":
        analyzeServes();
        break;
      case "0":
        showMenu();
        break;
    }
  });
}

showMenu();
