// IIFE
(function () {
  console.log("This will never run again");
  const isPrivate = 23;
});

(() => console.log("THIS WILL ALSO NEVER RUN AGAIN!"))();
