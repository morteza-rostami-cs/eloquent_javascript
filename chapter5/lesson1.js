// higher order functions

// sum 1 to 19, including 10
let total = 0;
let count = 1;

while (count <= 10) {
  total += count;
  count++;
}
console.log(total);

// callback function

function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

repeat(4, (i) => console.log(i));

// higher order function:: is a func that operates on other functions.
// taking a func as arguments
// returning a function

// the idea is really:: js functions are values (objects) that can be stored and passed around.

// storing a function in variable
const fn = (msg) => console.log(msg);

console.log(fn.name); // fn
fn("fuck me");

// we use higher order func to abstract over actions

const add = (a, b) => a + b;

function calc(a, b, operation) {
  return operation(a, b);
}

console.log(calc(2, 4, add)); //6

// return a function, and combining behavior
function noisy(fn) {
  // logging wrapper, calls fn, and logs stuff
  return (...args) => {
    // args, is an array
    console.log(Array.isArray(args)); // true
    console.log("calling with", args);

    // fn, is some kinda of filter
    const res = fn(...args);

    console.log("returned", res);
    return res;
  };
}

// just for demonstration , otherwise we could just call .min()
noisy(Math.min)(1, 2, 3); // 1
noisy(Math.max)(1, 2, 3); // 3

{
  // more abstraction
  function unless(test, then) {
    // if not true/false, do his
    if (!test) then();
  }

  // abstracting the loop
  function repeat(n, action) {
    for (let i = 0; i < n; i++) {
      action(i);
    }
  }

  // combine repeat and action
  repeat(10, (i) => {
    // print something only on odd values
    // unless is even => print odd
    unless(i % 2 === 0, () => console.log(i, "is odd"));
  });
}

const scores = [12, 13, 14, 15];

// does not return anything
const r = scores.forEach((v) => console.log(v));

console.log(typeof r); // undefined

// add 1 to each element and return a new array
const addOne = scores.map((v) => v + 1);
console.log(addOne); // [13, 14, 15, 16]
