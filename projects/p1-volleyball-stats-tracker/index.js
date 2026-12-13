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
    1. Overall stats
    2. Blocks
    3. Digs
    4. Serves
    5. Sets
    6. Spikes
    7. Exit

        `);
  rl.question("Select an option: ", (option) => {
    switch (option) {
      case "1":
        viewOverallStats();
        break;

      case "2":
        enterBlocks();
        break;
      case "3":
        enterDigs();
        break;
      case "4":
        enterServes();
        break;
      case "5":
        enterSets();
        break;
      case "6":
        enterSpikes();
        break;
      case "7":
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

function blockEfficiency() {
  rl.question("Enter total kills: ", (kills) => {
    rl.question("Enter total errors: ", (errors) => {
      rl.question("Enter total attempts: ", (attempts) => {
        const numberOfKills = Number(kills);
        const numberOfErrors = Number(errors);
        const numberOfAttempts = Number(attempts);
      });
    });
  });
}

showMenu();
