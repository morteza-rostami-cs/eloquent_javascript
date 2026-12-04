// @ts-check
// chapter 8:: bugs and errors

// var name = "ali";

// console.log(name);

// javascript classes and modules, are automatically, always on => "use strict" mode!!

/**
 * add two numbers together
 * @param {number} a - the first number
 * @param {number} b - the second number
 * @returns {number} the sum of `a` and `b`
 */
function add(a, b) {
  return a + b;
}

const res = add(2, 3);
console.log(res);

// const res2 = add(2, "3");
// console.log(res2);

/**
 * function to return user info
 * @param {{name: string, score: number}} user
 * @returns {string | null} - user info string
 */
function getUserInfo({ name, score }) {
  if (!name) return null;

  return `username: ${name} and score: ${score}`;
}

console.log(getUserInfo({ name: "ali", score: 20 }));

// type for object keys

/**
 * @typedef {object} Config
 * @property {string} host
 * @property {number} port
 * @property {boolean} [secure] - optional
 */

/**
 * @type {Config}
 */
const config = {
  host: "localhost",
  port: 3000,
  secure: false,
};

// inline type
/**
 * @type {{name: string, score: number, playing?: boolean}}
 */
const user = {
  name: "sara",
  score: 10,
};

console.log(config.host);
console.log(user.name, typeof user.playing); // sara, undefined

//generic

/**
 * @template T
 * @param {T[]} arr
 * @returns {T | undefined}
 */
function first(arr) {
  return arr[0];
}

// caller decides the type
console.log(first(["a", "b"]));
console.log(first([1, 2]));

// constrained generic, only string and number
/**
 * @template {string | number} T
 * @param {T[]} arr
 * @returns {T | undefined}
 */
function second(arr) {
  return arr[1];
}

// Error
// console.log(second([false, true]));

// test function

/**
 * runs a test, returns bool result
 * @param {string} label - describes what the test checks
 * @param {() => boolean} body - runs test and return bool
 * @returns {void}
 */
function test(label, body) {
  // check if test did not pass, throw
  if (!body()) {
    console.log(`Failed: ${label}`);
  } else {
    console.log(`Passed: ${label}`);
  }
}

// small test
test("one plus one is two", () => {
  return 1 + 1 === 2;
});

test("one times 2 is 3", () => {
  return 1 * 2 === 3;
});

test("convert to uppercase HELLO", () => {
  return "hello".toUpperCase() === "HELLO";
});

// a collection of tests => is called (test suite)

// test runner:: a program to organize and run tests

// buggy, conversion function

// convert a number to a string, in a given base,
// 13 => "13" (base 10)
// 13 => "1101" (base 2 binary)

/**
 * convert a number to a string, in a given base
 * @param {number} n - number to convert
 * @param {number} [base=10] - base 10 or 2 etc...
 * @returns {string}
 */
function numberToString(n, base = 10) {
  let result = "";
  let sign = "";

  // if n is negative, we keep the sign
  // but do our conversion with positive or absolute value of it
  if (n < 0) {
    // set sign to -
    sign = "-";
    // set n * -1 = make it positive
    n = -n;
  }

  // console.log(n);

  `
  algo:
  n % base => gives you the right most digit (ones)
  then, divide by base
  n = n / base
  and take the modulo again, to get other places, 
  for 10 based, we will have, 0 to 9 digits
  for 2 based, we have 0 and 1 digits

  // base 2

  13 % 2 = 1
  6 % 2 = 0
  if, odd => one remainder
  if, even => zero
  so, you get one and zero digits, from right to left
  `;
  // console.log(n % base); // 3
  // console.log(1 % base); // 1 / 10 = 0.1 => 1 remainder
  // console.log(n / base); // 1.3
  // console.log((n /= base)); // 1.3

  // do {
  //   console.log(n);
  //   result = String(n % base) + result;
  //   n /= base; <= bug!!! this returns a decimal, we need int (we need the whole number quotient)
  // } while (n > 0);

  // runs at least once, to handle n = 0
  do {
    result = String(n % base) + result; //left + right
    // each loop divide n by another base, 10 or 2 ...
    // we need the whole number quotient
    n = Math.floor(n / base);
  } while (n > 0); // keep dividing until n = 0 or less

  return sign + result;
}

const res2 = numberToString(13, 10);
console.log(res2); // 13

console.log(numberToString(13, 2)); // 1101
console.log(numberToString(-13, 2)); //- 1101
