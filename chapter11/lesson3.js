// @ts-check
// async function

// this just a function who returns a promise and goes for some async operation, which is setTimeout in this case, which runs somewhere else, outside of event loop, and calls the callback with resolved value later
function request() {
  console.log("making a request");
  return new Promise((resolve) => {
    setTimeout(function () {
      resolve("data");
    }, 1000);
  });
}

/**
 * can await an async operation
 * @returns {Promise<string>}
 */
async function foo() {
  // inside async function, await, pauses execution, for only this function, until promise settles, then continues with the rest of this function
  // if promise rejects, await throws it our of async and some who is awaiting has to handle it (sync try and catch does not handle async error)
  const data = await request();

  console.log("running after the pause");
  // wraps data, inside a promise
  return data;
}

// async function returns a promise, we can await to get the resolved value
// const res = await foo();
// console.log(res); //data

// ================
// generators

// can pause a function and resume later

// generator function
/**
 * @param {number} n
 * @returns {Generator<number, void, unknown>}
 */
function* powers(n) {
  // this is an infinite loop, but yield pauses it
  for (let current = n; ; current *= n) {
    // so we can call next() and get as many powers of x
    yield current;
  }
}

// make and use a generator
// returns an iterator .next()
const generator = powers(3);

console.log(generator.next()); // {value: 3, done: false}
console.log(generator.next()); // {value: 9, done: false}
console.log(generator.next()); // {value: 27, done: false}
console.log(generator.next()); // {value: 81, done: false}

// generators are iterable, so we can use them with for of
for (let power of powers(2)) {
  if (power > 40) break; // prevents infinite loop

  console.log(power);
}

//================== class with function generator

class Group {
  /**@type {string[]}*/
  #members = [];

  constructor() {
    this.#members = [];
  }

  get members() {
    return [...this.#members];
  }

  /**
   * @param {string} value
   * @returns {boolean}
   **/
  has(value) {
    return this.#members.includes(value);
  }

  /**
   * add non duplicate elements and return a boolean flag for success
   * @param {string} value
   * @returns {boolean}
   */
  add(value) {
    if (this.has(value)) return false;
    this.#members.push(value);
    return true;
  }

  /**
   * remove elements who exists
   * @param {string} value
   * @returns {boolean}
   */
  delete(value) {
    if (!this.has(value)) return false; //does not exists
    const index = this.#members.indexOf(value);
    // delete
    this.#members.splice(index, 1);
    return true;
  }

  // method generator, now we can for of, over Group
  *[Symbol.iterator]() {
    for (let i = 0; i < this.#members.length; i++) {
      yield this.#members[i];
    }
  }
}

const group = new Group();
group.add("1");
group.add("2");
group.add("3");
group.add("4");

for (let el of group) {
  console.log(el);
}

// group.add("1");

// console.log(group.has("1")); // true

// group.delete("1");

// console.log(group.members);

export default {};
