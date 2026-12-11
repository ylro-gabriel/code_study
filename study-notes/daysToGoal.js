//level 1
/*
1. what are we trying to find?
we are tryin to find the number of days it takes to reach the goal

2. what information changes everyday?
the day, the inrease or the money collected, then the total. each info affects the other

3.when should the loop stop?
when the goal is achieved
*/
function daysToFund(goal, firstDay, increase) {
  let days = 1; //start with day 1
  let dailyCollection = firstDay;
  let total = dailyCollection;

  while (total < goal) {
    // increase the daily collection by increase
    dailyCollection += increase;

    // add the new daily collection to the total
    total += dailyCollection;

    // increase the number of days by 1
    days++;
  }

  return days;
}

// console.log(daysToFund(20, 5, 2));

//level 2
function weeksToTarget(target, startingJump, weeklyImprovement) {
  let currentJump = startingJump;
  let weeks = 0;

  while (currentJump < target) {
    currentJump += weeklyImprovement;
    weeks++;
  }

  return weeks;
}

// console.log(weeksToTarget(30, 20, 2)); // 5
// console.log(weeksToTarget(40, 20, 2)); // 10
// console.log(weeksToTarget(25, 20, 5)); // 1

/*
What exactly should the function return?

the function should return a number representing the weeks needed to achieve the target vertical jump

What variables do you think you'll need?

totalHeight - accumulator
days - acts as the counter as well as the return
increase - this is the parameter. i think the problem didnt mentioned that this should increase by two every week. but this shoould be used to increase the totalHeight per week

Which variables will change every week?
totalHeight and days


What condition should make the loop stop?
when the totalHeight (of jump) is greater than or equal to the goal/target
*/

// level 3
function weeksToSave(target, startingSaving, weeklySavings, weeklyExpenses) {
  let weeks = 0;
  let total = startingSaving;

  while (total < target) {
    total += weeklySavings - weeklyExpenses;
    weeks++;
  }

  return weeks;
}

// //test case
// console.log(weeksToSave(1000, 100, 150, 50)); // expected: 9
// console.log(weeksToSave(500, 200, 100, 25));
// // Expected: 4

//level 4
function daysToServeGoal(target, firstDay, dailyIncrease) {
  let totalServes = firstDay;
  let days = 1;
  let dailyServes = firstDay;

  while (totalServes < target) {
    days++;
    dailyServes += dailyIncrease;
    totalServes += dailyServes;
  }

  return days;
}

//test case
// console.log(daysToServeGoal(50, 5, 3)); // 5
// console.log(daysToServeGoal(100, 10, 5)); // 5
// console.log(daysToServeGoal(5, 5, 3)); // 1

//level 5
function daysToServingGoal(
  target,
  firstDayAttempts,
  firstDaySucess,
  dailyAttemptIncrease,
  dailySuccessIncrease,
) {
  let days = 1;
  let totalAttempts = firstDayAttempts;
  let totalSuccess = firstDaySucess;

  let dailyAttempts = firstDayAttempts;
  let dailySuccessful = firstDaySucess;

  while (totalSuccess < target) {
    days++;
    dailyAttempts += dailyAttemptIncrease;
    dailySuccessful += dailySuccessIncrease;

    totalAttempts += dailyAttempts;
    totalSuccess += dailySuccessful;
  }

  return days;
}

// console.log(daysToServingGoal(30, 20, 5, 5, 3)); // 4
// console.log(daysToServingGoal(50, 20, 5, 5, 3)); // 5
// console.log(daysToServingGoal(5, 20, 5, 5, 3));  // 1

function daysToReachBlockGoal(
  target,
  firstDayAttempts,
  firstDayBlocks,
  dailyAttemptIncrease,
  dailyBlockIncrease,
) {
  let days = 1;
  let dailyAttempts = firstDayAttempts;
  let dailyBlocks = firstDayBlocks;
  let totalAttempts = firstDayAttempts;
  let totalBlocks = firstDayBlocks;

  while (totalBlocks < target) {
    days++;
    dailyAttempts += dailyAttemptIncrease;
    dailyBlocks += dailyBlockIncrease;

    totalAttempts += dailyAttempts;
    totalBlocks += dailyBlocks;
  }

  return days;
}

// console.log(daysToReachBlockGoal(25, 30, 4, 5, 3));

//level 6
function analyzeServingPractice(firstDayServes, dailyIncrease, targetDays) {
  let totalDays = 1; //because we start with firstDayServes
  let dailyServes = firstDayServes;
  let totalServes = firstDayServes; //accumulator
  let qualifyingDays = 0;
  let qualifyingServes = 0; //accumulator

  while (totalDays < targetDays) {
    totalDays++;
    dailyServes += dailyIncrease;
    totalServes += dailyServes;

    if (dailyServes >= 10) {
      qualifyingServes += dailyServes;
      qualifyingDays++;
    }
  }

  return {
    totalDays,
    totalServes,
    qualifyingDays,
    qualifyingServes,
  };
}

console.log(analyzeServingPractice(6, 2, 5));

//link :https://chatgpt.com/c/6b0d8a59-1024-83ec-87b4-0bfaf3e24042
