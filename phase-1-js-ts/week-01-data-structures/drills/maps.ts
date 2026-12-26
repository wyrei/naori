import { game, restaurant as r } from "./data.ts";
/**
 * NOTES:
 *  - Map can have different types of keys (eg. arrays, strings.. etc)
 *  - set() and get()
 *  - has() - to check if it contains a certain key  / object also has 'hasOwnProperty'
 *  - delete() - to remove a value using their key (eg. setName.delete('color'))
 */

// reusable
function getCurrentSize(map: any) {
  return map.size;
}

// creation of new Map restaurant
const restauMap = new Map();
restauMap.set("name", "Classico Italiano");
restauMap.set(1, "Firenze, Italy");

/**
 * returns -> 
 * Map(3) {
 *  'name' => 'Classico Italiano',
 *  1 => 'Firenze, Italy',
 *  2 => 'Lisbon, Portugal'
}
 */

console.log(restauMap.set(2, "Lisbon, Portugal"));

restauMap
  .set("categories", ["Italian", "Pizzeria", "Vegeterian", "Organic"])
  .set("open", 11)
  .set("close", 23)
  .set(true, "We are open :D")
  .set(false, "We are closed :(");

console.log("Get name (key): ", restauMap.get("name"));
console.log("Get true (key): ", restauMap.get(true));
console.log("Get 1 (key): ", restauMap.get(1));

const time = 21;

// returns -> We are open :D
console.log(
  `Is restauMap still open at ${time}: `,
  restauMap.get(time > restauMap.get("open") && time < restauMap.get("close")),
);

// returns -> true
console.log(
  'Does the restauMap has "categories" key: ',
  restauMap.has("categories"),
);

// delete
// will delete the number 2 key which contains the value
// of Lisbon, Portugal
restauMap.delete(2);

console.log("Deleted number 2 key: ", restauMap);

// array as keys
restauMap.set([1, 2], "Test");
console.log("Added array as keys: ", restauMap);

console.log("restauMap size: ", getCurrentSize(restauMap));

// returns -> undefined
/**
 * Explanation:
 *! A Map finds keys by identity, not by appearance. It compares keys almost exactly like ===:
 *!  - Primitives (strings, numbers, booleans) are compared by value.
 *!    Every "open" is the same "open", so get("open") finds the key you set.
 *!  - Objects and arrays are compared by reference,
 *!    meaning which object in memory it is, not what's inside.
 */
console.log(
  "Using an array ([1,2]) directly to get the value: ",
  restauMap.get([1, 2]),
);

/**
 * ! to overcome the undefined:
 *   - we define the variable coz it will refer to the same place in the memory
 */
const arrKey = [1, 2];
restauMap.set(arrKey, "Test");
console.log("Added a new array key: ", arrKey);
console.log("restauMap size: ", getCurrentSize(restauMap));

/**
 * ! Maps: iteration
 *  first position: key
 *  second position: value
 *
 *! - the Map constructor needs a consistent key type (K) and value type (V).
 */

// Map<KeyType, ValueType>
//
// string | number means the key can be either a string OR a number.
// The second string means every value must be a string.
//
// We explicitly declare these types because TypeScript cannot always
// correctly infer mixed key types from the entries passed to Map().

const quesMap = new Map<any, any>([
  ["question", "What is the best programming language in the world?"],
  [1, "C"],
  [2, "Java"],
  [3, "JavaScript"],
  ["correct", 3],
  [true, "Correct 🥳"],
  [false, "Try again!"],
]);

// Question Map
console.log("Question Map: ", quesMap);

// Convert Object to Map
console.log(Object.entries(r.openingHours));
const hoursMap = new Map(Object.entries(r.openingHours));
console.log("Converted Object to Map (openingHours): ", hoursMap);

// Quiz app:
console.log(quesMap.get("question"));

// destructuring and logging the answer options
for (const [key, value] of quesMap) {
  if (typeof key === "number") console.log(`Answer ${key}: ${value}`);
}

const answerQuiz = 3;
function getCorrectAnswer(answer: any) {
  const isCorrect = quesMap.get("correct") === answer;
  return quesMap.get(isCorrect);
}

console.log(getCorrectAnswer(answerQuiz));

// Convert Map to Array
console.log("Converted Map to Array: ", [...quesMap]);
console.log("Converted Map to Array (keys only): ", [...quesMap.keys()]);
console.log("Converted Map to Array (values only): ", [...quesMap.values()]);

// ==================== Coding Challenge #3 ======================
//
// Let's continue with our football betting app! This time, we have a map called
// 'gameEvents' (see below) with a log of the events that happened during the
// game.
//
//  The values are the events themselves, and the keys are the minutes in which
// each event happened (a football game has 90 minutes plus some extra time).
//
// Your tasks:
//  1. Create an array 'events' of the different game events that happened (no
//     duplicates)
//  2. After the game has finished, is was found that the yellow card from minute 64
//     was unfair. So remove this event from the game events log.
//  3. Compute and log the following string to the console: "An event happened, on
//      average, every 9 minutes" (keep in mind that a game has 90 minutes)
//  4. Loop over 'gameEvents' and log each element to the console, marking
//      whether it's in the first half or second half (after 45 min) of the game, like this:
//      [FIRST HALF] 17: ⚽ GOAL

const gameEvents = new Map([
  [17, "⚽ GOAL"],
  [36, "🔁 Substitution"],
  [47, "⚽ GOAL"],
  [61, "🔁 Substitution"],
  [64, "🔶 Yellow card"],
  [69, "🔴 Red card"],
  [70, "🔁 Substitution"],
  [72, "🔁 Substitution"],
  [76, "⚽ GOAL"],
  [80, "⚽ GOAL"],
  [92, "🔶 Yellow card"],
]);

// 1. Array of events (no duplicates)
const uniqueGameEvents = [...new Set(gameEvents)];
console.log("Unique Game Events: ", uniqueGameEvents);

// 2. Minute 64 if unfair - remove it
console.log("Delete minute 64 from gameEvents: ", gameEvents.delete(64));
console.log("New gameEvents after deletion: ", gameEvents);

// 3. Compute and log "An event happened, on
//      average, every 9 minutes"
console.log(`An event happened, on
//      average, every ${90 / gameEvents.size} minutes`);

// 4. first half - before 45mins | second half - after 45mins
const firstHalf = 45;
for (const [key, value] of gameEvents) {
  if (key < firstHalf) {
    console.log(`[FIRST HALF] ${key}: ${value}`);
  } else {
    console.log(`[SECOND HALF] ${key}: ${value}`);
  }
}
