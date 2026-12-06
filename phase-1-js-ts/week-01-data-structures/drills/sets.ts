/**
 * Notes:
 *  - Sets don't have indexes
 */

console.log("node watch");

const orderSet = new Set(["Pasta", "Pizza", "Pizza", "Risotto"]);

// { "Pasta", "Pizza", "Risotto"}
console.log(orderSet);

// { "J", "o", "n", "a", "s" }
console.log(new Set("Jonas"));

console.log(orderSet.size);

// similar to .includes() method in Arrays
console.log(orderSet.has("Bread"));

// will only add one of them
orderSet.add("Garlic Bread");
orderSet.add("Garlic Bread");
console.log(orderSet);

for (const order of orderSet) console.log(order);

const staff = ["Waiter", "Chef", "Waiter", "Manager", "Chef", "Waiter"];
const staffUnique = new Set(staff);
// Unique positions and conversion to array
const staffUniqueArr = [...new Set(staff)];
console.log("Set:", staffUnique);
console.log("Array:", staffUniqueArr);

// New Operations to Make Sets Useful

const italianFoods = new Set([
  "pasta",
  "gnocchi",
  "tomatoes",
  "olive oil",
  "garlic",
  "basil",
]);

const mexicanFoods = new Set([
  "tortillas",
  "beans",
  "rice",
  "tomatoes",
  "avocado",
  "garlic",
]);

const commonFoods = italianFoods.intersection(mexicanFoods);
console.log("Intersection of two foods: ", commonFoods);

// Difference italian: { "pasta", "gnocchi", "olive oil", "basil" }
const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
console.log("Difference italian: ", uniqueItalianFoods);

// Difference mexican: { "tortillas", "beans", "rice", "avocado" }
const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);
console.log("Difference mexican: ", uniqueMexicanFoods);

// Difference italian and mexican: { "pasta", "gnocchi", "olive oil", "basil", "tortillas", "beans", "rice", "avocado" }
const uniqueItalianAndMexicanFoods =
  italianFoods.symmetricDifference(mexicanFoods);
console.log("Unique italian and mexican foods: ", uniqueItalianAndMexicanFoods);

// @returns — a boolean indicating whether this Set has no elements in common with the argument.
// returns -> false since they have common values
console.log(italianFoods.isDisjointFrom(mexicanFoods));
