// @ts-check
import readline from "node:readline/promises";
// error propagation

// throwing an exception that goes up the call stack, until some function handles it

// or, returning a value that shows operation failed, something like: null, undefined, -1

const scanner = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//get a number input
/**
 * get use number input
 * @param {string} prompt
 * @returns {Promise<number | null>}
 */
async function promptNumber(prompt) {
  const str = await scanner.question(prompt);
  const num = Number(str);

  // check if value is NaN, meaning user inputs a value that can not be converted to number
  if (Number.isNaN(num)) return null;
  else return num;
}

// const value = await promptNumber("Enter a number: ");
// console.log(value);

// !value => would fail on 0 => cause: zero is falsy
// if (value === null) {
//   // we assume error
//   console.log("that was not a valid number");
// } else {
//   console.log(`user input number: ${value}`);
// }

// return an object with special prop for failure
/**
 * return an array last element
 * @template T
 * @param {T[]} array - take an array with any value
 * @return {{failed: boolean, value: T | undefined}}
 */
function lastElement(array) {
  // if we just return something like, null or undefined, the array might also have those as values: eg: [undefined], but returning failed: true => specifies that our function failed => and we can handle it from the outside
  if (array.length === 0) return { failed: true, value: undefined };

  return { failed: false, value: array[array.length - 1] };
}

const res = lastElement([3]);
// handling the error returned from lastElement() function
if (res?.failed) {
  console.error("array is empty");
} else {
  console.log("last value: ", res.value);
}

// exceptions

// something goes wrong inside a function, we throw exception, up the call stack => and function that knows how to handle this type of error, handles it

// custom error
// so, error instanceof Error => true
class InputError extends Error {}

/**
 * get a direction
 * @param {string} prompt
 * @returns {Promise<string>}
 */
async function promptDirection(prompt) {
  const direction = await scanner.question(prompt);

  if (direction.toLowerCase() === "left") return "L";
  if (direction.toLowerCase() === "right") return "R";

  // it throws an error, on invalid input
  throw new InputError("Invalid direction: " + direction);
}

async function lock() {
  const res = await promptDirection("Enter a direction: ");
  if (res === "L") {
    return "a house";
  } else {
    return "two angry bears";
  }
}

async function run() {
  try {
    const res = await lock();
    console.log(res);
  } catch (
    /**@type {unknown} */
    e
  ) {
    //in javascript, type of error e, can be anything, cause we can throw any value, and not just Error, so, lets narrow the type here to Error
    if (e instanceof Error) {
      console.table({
        message: e.message,
        // error type
        name: e.name,
      });
      console.log(e.stack);
      if (e.cause) console.log(e.cause);
      else console.log("no cause supplied");
    } else {
      console.error(e);
    }
  }
}

// await run();

/**
 * get user input
 * @param {string} msg
 * @returns {Promise<string>} - returns any value
 */
async function prompt(msg) {
  const res = await scanner.question(msg);
  return res;
}

// ==========================
// bad banking example

const accounts = {
  a: 100,
  b: 0,
  c: 20,
};
/**@typedef {keyof typeof accounts} Accounts */

/**
 * input account name and check for account existent
 * @returns {Promise<Accounts>}
 */
async function getAccount() {
  const name = await prompt("Enter your account name: ");

  // if account name does not exists, throw error
  if (!Object.hasOwn(accounts, name)) {
    throw new Error(`no such account: ${name}`);
  }

  // casting string to Account, after checking it exists in accounts keys
  return /**@type {Accounts} */ (name);
}

/**
 * transfer money
 * @param {Accounts} from - from account
 * @param {number} amount - amount of money
 * @returns {Promise<void>}
 */
async function transfer(from, amount) {
  if (!Object.hasOwn(accounts, from)) return;
  // check for sufficient balance
  if (accounts[from] < amount) return;

  // we subtract first , then we ask for to_account , but call to getAccount() might fail!! so, our sub operation changes the state, but we did not do the add to to_account operation
  //   accounts[from] -= amount;
  //   accounts[getAccount()] += amount;

  // correct way is to get the destination first and validate, before, changing any state
  const toAccount = await getAccount();

  accounts[from] -= amount;
  accounts[toAccount] += amount;

  console.log(`from ${from} to ${toAccount}, amount: ${amount}`);
  console.log(accounts);
}

async () => {
  //   getAccount();

  //try needs to await for async function, to catch the Error, otherwise we are not handling the async error
  try {
    await transfer("a", 2);
  } catch (error) {
    if (error instanceof Error) console.log(error.message);
    else console.log(error);
  } finally {
    console.log("this runs, on error or success");
  }
};

// In Node.js, an uncaught exception normally causes the process to terminate.

async function getDirection() {
  // keeps looping until we get a valid direction
  for (;;) {
    try {
      // if direction is invalid, throws error
      const dir = await promptDirection("Enter a direction: left or right\n");
      console.log(dir);
      break;
    } catch (error) {
      // global catch clause

      // direction invalid input Error
      if (error instanceof InputError) {
        console.log("try again.", error.message);
      }

      // any error
      if (error instanceof Error) {
        console.log(error.message);
        // on a typo, wrong binding, break
        break;
      }

      // if we handle specific errors , we should throw the rest up the stack, or we might lose some!! (silent errors)
      // we could also throw from here again
      // throw error
    }
  }
  console.log("goodbye bitch");
}

getDirection();

// example of assertion

/**
 * return array first element
 * @template T
 * @param {T[]} array - array of any element
 * @return {T} - first array element
 */
function firstElement(array) {
  // throw exception if array is empty
  // assertion:: is more like a rule or expected value, that should not be violated!!
  if (array.length === 0) {
    throw new Error("firstElement was called with []");
  }
  return array[0];
}

console.log(firstElement([1, 2, 3]));
