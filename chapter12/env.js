// @ts-check

/**@typedef {import("./parser.js").Value} Value */

// global scope for build in bindings
/**@type {import("./evaluator.js").Scope} */
export const globalScope = Object.create(null);

// true and false is just a wordExpression
// we map them to these
globalScope.true = true;
globalScope.false = false;

// operators
for (let operator of ["+", "-", "*", "/", "==", "<", ">"]) {
  // we assign a function to each operator, that takes 2 args and apply js equivalent operator on values
  // eg: function(a, b) {return a < b}
  globalScope[operator] = Function(
    "a, b", // function parameters
    `return a ${operator} b;`, // function body
  );
}

// print, applicationExpression type,
// print("hi") , map it to a function
/**
 * print value to console
 * @param {Value} value
 */
globalScope.print = function print(value) {
  console.log(value);
  // all functions are expression, and need to return a value, string, number(int), boolean
  return value;
};
