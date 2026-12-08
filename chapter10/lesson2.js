// use an immediately invoked function as a module

const module = (function () {
  // private, local to this function
  const names = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // basically, returns an object for it's public interface
  return {
    name(number) {
      return names[number];
    },

    number(name) {
      name = name.replace(/^\w/, (c) => c.toUpperCase());
      return names.indexOf(name);
    },
  };
})();

console.log(module.number("friday")); //5

//==================
//==================

// common js

// require
// exports

// load a dependency
// const ordinal = require("ordinal")

`
# export like this

exports.formatDate = function(date, format) {
   //something
}

# import like this
const {formatDate} = require("./format-date.js")
`;

// an example of dynamic import

async function foo() {
  // this imports the entire module, named exports and default
  // import() returns a promise
  const module = await import("./seasonname.js");
  const seasons = module.default;

  console.log(seasons[0]); // winter
}

foo();
