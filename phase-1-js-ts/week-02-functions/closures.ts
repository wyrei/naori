const secureBooking = function () {
  let passengerCount = 0;

  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
};

const booker = secureBooking();

//booker function still has an access
//since closure makes a function remember
//all the variables that existed at the function's birthplace
// so secureBooking is the BIRTHPLACE
booker();
booker();
booker();
