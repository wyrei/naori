import { flights } from "./data.ts";

/**
 * NOTES:
 *  - indexOf()
 */

const airline = "TAP Air Portugal";
const plane = "A320";

// ? indexes are useful especially in slice method
console.log("INDEX OF: ", airline.indexOf("r"));
console.log("LAST INDEX OF: ", airline.lastIndexOf("r"));
console.log(airline.indexOf("portugal"));

// ? substring
// needs indexes as arguments
console.log("SLICE INDEX 4: ", airline.slice(4));
console.log("SLICE INDEX 4, 7: ", airline.slice(4, 7));

console.log(
  "SLICE INDEX 0, INDEX OF ' ': ",
  airline.slice(0, airline.indexOf(" ")),
);

console.log(
  "SLICE LASTINDEXOF ' ' + 1: ",
  airline.slice(airline.lastIndexOf(" ") + 1),
);

console.log("AIRLINE SLICE 2: ", airline.slice(-2));
console.log("AIRLINE SLICE 1, -1: ", airline.slice(1, -1));

const checkMiddleSeat = function (seat: string) {
  // B and E re middle seats
  const s = seat.slice(-1);
  if (s === "B" || s === "E") {
    console.log("You got the middle seat 😔");
  } else {
    console.log("You got lucky 🤗");
  }
};

checkMiddleSeat("11B");
checkMiddleSeat("23C");
checkMiddleSeat("3E");

console.log("new String: ", new String("jonas"));
console.log("typeof: ", typeof new String("jonas"));

//////////////////////////////////////////////
let passenger = "joNaS";
const passengerLower = passenger.toLowerCase();
const passengerCorrect = passenger[0].toUpperCase() + passengerLower.slice(1);
console.log("Passenger:", passenger);
console.log("Passenger Correct:", passengerCorrect);

// Comparing Emails
const email = "hello@jonas.io";
const loginEmail = " Hello@Jonas.Io\n";

console.log("REGULAR EMAIL: ", email);
console.log("LOGIN EMAIL WITH SPACES: ", loginEmail);

const normalizedEmail = loginEmail.toLowerCase().trim();
console.log(email === normalizedEmail);

// Replacing
const priceGB = "288,97£";
const priceUS = priceGB.replace("£", "$").replace(",", ".");
console.log("priceGB to priceUS: ", priceUS);

const announcement =
  "All passengers come to boarding door 2. Boarding door 23!";

// console.log("REPLACE ALL door -> gate: ", announcement.replace("door", "gate"));
// REGULAR EXPRESSION
console.log("USING REGEX: ", announcement.replace(/door/g, "gate"));

/**
 * BOOLEAN
 * - includes
 * - startsWith
 */

const planeNeo = "Airbus 320neo";
console.log(
  `using includes - ${planeNeo} includes A320?: `,
  planeNeo.includes("A320"),
);
console.log(
  `using includes - ${planeNeo} includes Boeing?: `,
  planeNeo.includes("Boeing"),
);
console.log(
  `using includes - ${planeNeo} includes Air?: `,
  planeNeo.includes("Air"),
);

if (planeNeo.startsWith("Airbus") && planeNeo.endsWith("neo")) {
  console.log("Part of the NEW Airbus family");
}

// Practice exercise
const checkBaggage = function (items: string) {
  const baggage = items.toLowerCase();

  if (baggage.includes("knife") || baggage.includes("gun")) {
    console.log("You are NOT allowed");
  } else {
    console.log("Welcome aboard!");
  }
};

checkBaggage("I have a laptop, some food, and a pocket knife");
checkBaggage("Socks and camera");

// split
// [ 'a', 'very', 'nice', 'string' ]
console.log("a+very+nice+string".split("+"));
const [firstName, lastName] = "Jonas Luis".split(" ");

console.log(firstName, lastName);

// join
const mrNewName = ["Mr", firstName, lastName.toUpperCase()].join(" ");
console.log(mrNewName);

const capitalizeName = function (name: string) {
  const names = name
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((n) => n[0].toUpperCase() + n.slice(1))
    .join(" ");

  console.log(names);
};

capitalizeName("jessica ann smith davis");
capitalizeName("jonas schmedtmann");
capitalizeName("JONAS SCHMEDTMANN");
capitalizeName("  john    doe  ");

// padding
const message = "Go to gate 23!";
// +++++++++++Go to gate 23!+++++
console.log(message.padStart(25, "+").padEnd(30, "+"));

// masking
const maskCreditCard = function (number: number | string) {
  const str = String(number);
  const last = str.slice(-4); //take the last four digits
  return last.padStart(str.length, "*");
};

console.log(maskCreditCard(80544324));
console.log(maskCreditCard("43246456"));

// repeat
console.log("test".repeat(5));

// Coding Challenge #4
/* 
Write a program that receives a list of variable names written in underscore_case 
and convert them to camelCase. 
The input will come from a textarea inserted into the DOM (see code below to 
insert the elements), and conversion will happen when the button is pressed. 

Test data (pasted to textarea, including spaces): 
- underscore_case 
-  first_name 
- Some_Variable  
-   calculate_AGE 
- delayed_departure 

Should produce this output (5 separate console.log outputs): 
- underscoreCase      ✅ 
- firstName           ✅✅ 
- someVariable        ✅✅✅ 
- calculateAge        ✅✅✅✅ 
- delayedDeparture    ✅✅✅✅✅ 

Hints: 
  § Remember which character defines a new line in the textarea 
  § The solution only needs to work for a variable made out of 2 words, like a_b 
  § Start without worrying about the name conversion working. Tackle that only after you have the variable 
  § This challenge is difficult on purpose, so start watching the solution in case you're stuck. Then pause and continue!
*/

const camelCaseConverter = function (word: string) {
  const titleCase = word
    .trim()
    .toLowerCase()
    .split("_")
    .map((w) => {
      return w[0].toUpperCase() + w.slice(1).toLowerCase();
    });

  // ["Underscore", "Case"];
  console.log(titleCase);
  // underscoreCase
  console.log(titleCase[0].toLowerCase() + titleCase.slice(1));
};

camelCaseConverter("underscore_case");
// camelCaseConverter(" first_name");
