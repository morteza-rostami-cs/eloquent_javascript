// @ts-check

// chapter 11:: async programming

// a thread :: is a path of execution within a running program.
// operating system can switch between threads
// on a machine with multiple cores => different threads may also execute at the same time

// js async::
// js event loop, hands out some operation/function to outside process => when the async operation done => it puts the result into a (callback queue) => and event loop picks it up and gives it to our program

//async operation
// event loop, hands out this callback to outside, to be processes, when ever they can, and it does take 1000 ms => but there is no guarantee it will run after exact 1000 ms
const res = setTimeout(() => console.log("tick"), 1000);

console.log("after timeout"); // this runs before tick

// returns a Timeout object
console.log(res);

// Promise object

/**@type {Promise<number>} */
const fifteen = Promise.resolve(15); // return a resolved promise

console.log(fifteen); // Promise {15}

// we can use .then, on a promise
// fifteen.then((v) => console.log(`got ${v}`));

// we could also await it, (top level await, is only allowed inside a module)
const value = await fifteen;

console.log(value); // 15

// ==============

async () => {
  /**@type {(value: any) => void} */
  let resolver = (value) => {};
  const fuck = new Promise((resolve) => {
    resolver = resolve;
  });

  resolver("done"); // resolve a promise

  console.log(fuck); // Promise {<pending>}

  fuck.then((v) => console.log("fuck, ", v));

  // returns the same promise, but resolved
  const fuck2 = Promise.resolve(fuck);

  if (fuck === fuck2) {
    console.log(".resolve() does not wrap an promise, returns the same shit");
  }

  const f = await fuck2;
  console.log(f); // done

  //================ or something like this

  // callback is called::  executor
  const p = new Promise((resolve) => {
    // it gets resolved after x second
    setTimeout(() => resolve("fucker"), 2000);
  });

  console.log(p);

  const res = await p;
  console.log(res); // fucker
};

(async () => {
  // a function that returns a promise, that when it resolves returns something
  /**
   * some times resolves and sometime rejects
   * @param {string} name
   * @returns {Promise<string>}
   */
  function fuckMe(name) {
    return new Promise((resolve, reject) => {
      const choice = Math.random(); // 0 to 1

      // 50% resolved and 50% rejected
      if (choice <= 0.5) {
        setTimeout(() => resolve(`i fuck you ${name}`));
      } else {
        // reject() , set the promise status rejected
        setTimeout(() => reject(`you are ugly ${name}`));
      }
    });
  }

  //   const res = await fuckMe("bob");
  // reject() , must be handled by, .catch() or try and catch
  // a rejected promise, must be handled by some try and catch
  try {
    const res = await fuckMe("sara");
    console.log(res);
  } catch (e) {
    if (e instanceof Error) console.error(e.message);
    else console.log(e);
  }

  const res2 = fuckMe("angelina");

  res2
    .then((v) => {
      console.log(typeof v); // string
      console.log(v);

      // returns this value, wrapped in a Promise, so the next then can resolve it
      return v.toUpperCase();
    })
    .then((c) => {
      console.log(typeof c, c);
    })
    .catch((e) => {
      console.log(typeof e); // string
      console.log(e);
    });

  //  then , can  handle both success and reject
  fuckMe("jessica")
    .then(
      // handle resolve
      function success(v) {
        console.log(v);
        throw new Error("failed in then()");
      },
      //  handle original promise rejection
      function failure(e) {
        console.log(e);
      },
      //  we still need to handle an exception, that might come up inside the above .then()
    )
    .catch(function error(e) {
      if (e instanceof Error) console.log(e);
      else console.log(e);

      // catch also can return a promise
      return "none";
    })
    .then(function (v) {
      console.log("after catch, ", v ? v : "catch was not triggered");
    });

  // making a request
  /**
   * fake a request
   * @param {string} body
   * @returns {Promise<string>}
   **/
  function request(body) {
    return new Promise((resolve) => {
      setTimeout(function () {
        resolve(" fetched something! " + body);
      }, 2000);
    });
  }

  /**@type {Promise<string>} */
  const response = request("first");

  //.then() , always return a promise, even wrap normal values inside a promise, so, the next, promise.then() can happen (promise chaining)
  response
    .then((v) => {
      // make another request
      return request("second" + v);
    })
    .then((v) => {
      // fetched something! second fetched something! first

      console.log(v);
    });
})();

// Promise terminology

// pending, fulfilled, rejected

// pending :: outcome is not clear yet

// fulfilled :: succeed with a value

// rejected :: it failed with a reason

// lets make this a module
export default {};
