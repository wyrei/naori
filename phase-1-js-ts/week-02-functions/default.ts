const bookings = [];

//! ADDING DEFAULT VALUE
const createBooking = function (
  flightNum: any,
  numPassengers = 1,
  price: any = 199,
) {
  // ES5
  // short circuit - ugly boilerplate
  //   numPassengers ||= 1;
  //   price ||= 199;

  const booking = {
    flightNum,
    numPassengers,
    price,
  };

  console.log("BOOKING: ", booking);
};

createBooking("LH123");
createBooking("LH123", 2);
