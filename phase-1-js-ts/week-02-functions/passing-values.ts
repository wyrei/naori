//! HOW PASSING VALUE WORKS: PRIMITIVE VS REFERENCE
const flight = "LH234";
const jonas = {
  name: "Jonas Schmedtmann",
  passport: 234567854,
};

const checkIn = function (flightNum: any, passenger: Record<string, any>) {
  flightNum = "LH999";
  // manipulating the passenger, is also manipulating the jonas
  passenger.name = "Mr." + passenger.name;

  if (passenger.passport === 234567854) {
    console.log("Checked in!");
  } else {
    console.log("Wrong passport!");
  }

  console.log("checkin:", jonas);
};

checkIn(flight, jonas);

// same as doing
const flightNum = flight;
// when we try to copy an object, we are copying the reference
// to that object in the memory heap but they both point to the same memory
// whatever we change in the copy will also happeni n the original
const passenger = jonas;

const newPassport = function (person: any) {
  person.passport = Math.trunc(Math.random() * 10000000000000);

  console.log("newPassport:", jonas);
};

// data before:
// { name: 'Mr.Jonas Schmedtmann', passport: 234567854 }
//
// 1. we changed the passport number into a randomised one
newPassport(jonas);

// data after:
// { name: 'Mr.Mr.Jonas Schmedtmann', passport: 8294219733577 }
//
// 2. the result of the if-else block is 'Wrong passport!'
//    since the passport number is changed
checkIn(flight, jonas);

// PASSING VALUES IN FUNCTION: PASSING BY VALUE, PASSING BY REFERENCE
// many experienced programmers are confused by this when they switch language
// JS dont have passing by reference, only passing by value
