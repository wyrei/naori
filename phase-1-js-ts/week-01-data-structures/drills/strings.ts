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
