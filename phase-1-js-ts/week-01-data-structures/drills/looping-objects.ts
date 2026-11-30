import { restaurant, game } from "./data.ts";

const { openingHours } = restaurant;

// Looping Objects
const properties = Object.keys(openingHours);

// returns -> ["thu", "fri", "sat"]
console.log("Object.keys openingHours: ", properties);

let openStr = `We are open on ${properties.length} days: `;

for (const day of properties) {
  openStr += `${day}, `;
}

console.log(openStr);

// PROPERTY VALUES
// Object.values() returns an array containing the values of the object's properties.
// In this case, each value is an object containing the opening and closing hours.
const values = Object.values(openingHours);
console.log("Object.values: ", values);

// OBJECT ENTRIES (KEY-VALUE PAIRS)
// Object.entries() converts an object into an array of arrays.
// Each inner array contains two elements: [key, value].
// Example: ["thu", { open: 12, close: 22 }]
const entries = Object.entries(openingHours);
console.log("Object.entries: ", entries);

// Iterates over each key-value pair (inner array) from entries.
// [key, { open, close }] uses nested destructuring:
// 1. Array destructuring extracts the key (e.g., "thu") and the value (an object).
// 2. Object destructuring extracts the open and close properties from that value object.
for (const [key, { open, close }] of entries) {
  console.log(`On ${key} we open at ${open} and close at ${close}`);
}

///////////////////////////////////////
// Coding Challenge #2
/* 
Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }

///////////////////////////////////////
*/
// 1.
game.scored.forEach((player, index) => {
  console.log(`Goal ${index + 1}: ${player}`);
});
// 2.
const odds = Object.values(game.odds);
const sum = odds.reduce((acc, curr) => acc + curr, 0);
const average = sum / odds.length;
console.log("Average of the odds:", average.toFixed(2));
// 3.
for (const [key, value] of Object.entries(game.odds)) {
  let result = `Odd of`;
  // console.log('KEY', game[key])

  if (key === "x") {
    result += ` draw: ${value}`;
  } else if (key === "team1") {
    result += ` victory ${game.team1}: ${value}`;
  } else if (key === "team2") {
    result += ` victory ${game.team2}: ${value}`;
  }

  console.log(result);
}
// Bonus
let scorers: any = {};
game.scored.forEach((player, index) => {
  // if scorers[player] exists, use its value; otherwise, start at 0,  then add 1
  // concept used: short circuiting
  scorers[player] = (scorers[player] || 0) + 1;
});

console.log(scorers);
