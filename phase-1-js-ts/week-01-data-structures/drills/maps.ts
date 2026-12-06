import { restaurant as r } from "./data.ts";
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
