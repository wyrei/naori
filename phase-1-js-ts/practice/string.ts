const flights =
  "_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30";

// ❤️ Delayed Departure from FAO to TXL (11h25)
// .............Arrival from BRU to FAO (11h45)
// ...❤️ Delayed Arrival from HEL to FAO (12h05)
// ...........Departure from FAO to LIS (12h30)

const transformLoc = function (origin: string) {
  return origin.replace(/\d/g, "").toUpperCase();
};

function transformFlight([type, from, to, time]: string[]) {
  const isDelayed = type.includes("Delayed") ? `🔴 ${type}` : type;
  const output = `${isDelayed.replaceAll("_", " ")} from ${transformLoc(from)} to ${transformLoc(to)} (${time.replace(":", "h")}) `;

  return output.padStart(45, " ");
}

for (const flight of flights.split("+")) {
  console.log(transformFlight(flight.split(";")));
}
