const oneWord = function (str: any) {
  return str.replace(/ /g, "").toLowerCase();
};

const upperFirstWord = function (str: string) {
  // rest patter
  const [first, ...others] = str.split(" ");
  return [first.toUpperCase(), ...others].join(" ");
};

// higher order
const transformer = function (str: string, fn: (str: string) => string) {
  console.log(`Original string: ${str}`);
  console.log(`Transformed string: ${fn(str)}`);
};

transformer("JavaScript is the best!", upperFirstWord);
