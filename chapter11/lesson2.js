// @ts-check
// async programming, async functions and generators

// carla program

// we want to enter passcode
// there is a correct passcode, and everything else is incorrect.

// if we enter, a prefix (starting chars of passcode),
// and it is wrong => program rejects quickly!
// and if prefix is correctly part of our phrase, program (waits) for more input
// rejects the second we are wrong!

// if, you enter correct chars , it waits until full passcode (success)

// incorrect prefix => promise rejected
// correct but incomplete => promise pending
// complete passcode => promise fulfilled

//here we need some code, to validate passcode,
// resolve if complete
// pending if correct prefix
// reject if wrong prefix

const SecretCode = "55";

/**
 * take networkId, passcode, return a promise
 * @param {string} networkID
 * @param {string} passcode
 * @return {Promise<string>}
 */
function joinWifi(networkID, passcode) {
  return new Promise(function (resolve, reject) {
    // if passcode correct, resolve
    if (passcode === SecretCode) {
      resolve(`connected to ${networkID}`);
      // console.log(passcode === SecretCode);
      // if the prefix correct but not complete
    } else if (SecretCode.startsWith(passcode)) {
      setTimeout(() => {
        resolve("still waiting for more digits...");
      }, 100);
    } else {
      // console.log(passcode);
      // passcode prefix is incorrect
      reject("authentication failed");
    }
  });
}

// joinWifi("morteza", "123").then(console.log).catch(console.log);
// joinWifi("maryam", "555555").then(console.log).catch(console.log);

/**
 * wait for some original promise, either it settles first or timeout and we reject
 * if, original promise does not finish before timeout, it's value is lost
 * @param {Promise<any>} promise - original promise
 * @param {number} time
 * @returns {Promise<string>}
 */
function withTimeout(promise, time) {
  // console.log("join== ");
  return new Promise(function (resolve, reject) {
    // we reject original promise after x time
    const timer = setTimeout(() => {
      reject("time out");
    }, time);

    // if original promise resolved
    promise.then(
      (value) => {
        // clear timer
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

// const slowOperation = new Promise((resolve) => {
//   setTimeout(() => resolve("finished!"), 200);
// });

// we want to show, original promise resolves and settles our current promise! or timeout settles it!! nevertheless, once promise settles is over!
// withTimeout(slowOperation, 100).then(console.log).catch(console.error);

// fast original promise
// const fastOperation = new Promise((resolve) => {
//   setTimeout(() => resolve("its done"), 50);
// });

// withTimeout(fastOperation, 100).then(console.log).catch(console.error);

// ======================
// using recursion, with async operation

/**
 * use async and recursion, to crack passcode
 * @param {string} networkID
 * @returns {any}
 */
function crackPasscode(networkID) {
  /**
   * recursive function
   * @param {string} code
   * @param {number} digit
   * @returns {Promise<string>}
   */
  function nextDigit(code, digit) {
    let newCode = code + digit;

    // console.log("Frame: ", newCode);

    const res = withTimeout(
      // promise
      joinWifi(
        networkID,
        newCode, // passcode
      ),
      50, // time
    )
      .then(() => {
        // our base case, when passcode gets resolved in joinWifi()
        console.log("base case: ", newCode);
        return newCode;
      }) //???
      .catch((failure) => {
        console.log(failure);
        // if, timer (timeout) runs in withTimeout(), which only happens when, we hit, newCode = 5 , and it matches prefix of out secret code in joinWifi()
        if (failure === "time out") {
          // passcode was wrong => so we start from 0 , again
          const res = nextDigit(newCode, 0);
          // console.log(res);
          return res;
        }

        // this runs when joinWifi() rejects for wrong passphrase, so we increment eg: 50 => 51 => 52 ...
        if (digit < 9) {
          const res = nextDigit(code, digit + 1);
          // console.log(res);
          return res;
        }

        //our catch runs in 2 scenarios (reject), timeout nad wrong passcode, and in both our catch returns a promise<pending> so , this throw does not run, if it does , it breaks our promise chain
        throw failure;
      });

    return res;
  }

  return nextDigit("", 0);
}

// const res = crackPasscode("123").then(console.log);
// console.log("promise: ", res);

{
  function foo() {
    return new Promise(function (resolve, reject) {
      const percent = Math.random();

      if (percent <= 0.5) {
        resolve("success " + percent);
      } else {
        reject("failed " + percent);
      }
    });
  }

  // const promise = foo();

  // // if rejected, then() does not run at all
  // const val = promise.then((v) => v).catch(console.error);
  // console.log(val);

  // ==============

  /**
   * @param {number} n
   * @returns {Promise<string>}
   **/
  function countdown(n) {
    // n = 2, result = "Done!"
    // n = 1 , result = "Done!"
    // n = 0, return Promise<"Done!">
    console.log("Frame: ", n);

    // base case
    if (n === 0) return Promise.resolve("Done!");

    // .then(), resolves, Promise<"Done!">, and result = "Done!"
    // key thing is, in each frame, result = "Done!" => goes into Promise.resolve() and becomes a Promise<"Done!">, but it gets resolve, in the next .then() clause
    return Promise.resolve(countdown(n - 1)).then((result) => {
      console.log("returning from: ", n); // 1, 2
      return result;
    });
  }

  // countdown(2).then(console.log);

  // when, passing a promise into a promise, it returns the same original promise
  // returns the same promise{ali}
  // console.log(Promise.resolve(Promise.resolve("ali")));
}

// ========================

export default {};
