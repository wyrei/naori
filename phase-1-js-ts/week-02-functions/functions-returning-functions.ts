const greet = function (greeting: any) {
  return function (name: any) {
    console.log(`${greeting} ${name}`);
  };
};

//Output:
// Hey Jonas
// Hey Steven
const greeterHey = greet("Hey");
greeterHey("Jonas");
greeterHey("Steven");

greet("Hello")("Jonas");
