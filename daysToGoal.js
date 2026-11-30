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

console.log(weeksToTarget(30, 20, 2)); // 5
console.log(weeksToTarget(40, 20, 2)); // 10
console.log(weeksToTarget(25, 20, 5)); // 1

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
//link : https://chatgpt.com/c/6b0c3f9a-c350-83ec-9958-3bba10ec8dc4
