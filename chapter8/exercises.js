// @ts-check

// chapter 8:: exercises

// retry

class MultiplicatorUnitFailure extends Error {}

/**
 * 20% of the times, multiplies and 80% throws exception
 * @param {number} a
 * @param {number} b
 * @returns {number} - result of multiplication
 */
function primitiveMultiply(a, b) {
  // 0 to 1 => 0.2 = 20% and 0.8 = 80% of 1 and 1 is 100%
  if (Math.random() < 0.2) {
    return a * b;
  } else {
    // other 80%
    throw new MultiplicatorUnitFailure("Klunk");
  }
}

/**
 * take two numbers, call primitiveMultiply(), until succeed
 * do not catch unrelated exception, throw up!
 * @param {number} a
 * @param {number} b
 * @return {number} - multiplication result
 */
function runMultiply(a, b) {
  // stuck in this infinite loop, until succeed
  for (;;) {
    try {
      const res = primitiveMultiply(a, b);

      return res; // if function succeed
    } catch (e) {
      // catch specific exception
      if (e instanceof MultiplicatorUnitFailure) {
        console.log("\n=====\n");
        console.log(e.message);
      } else {
        // throw this up the stack, in case of any other errors
        throw e;
      }
    }
  }
}
const res = runMultiply(2, 3);
console.log(res);

//======================
// the locked box

// we are given a box object
const box = new (class {
  locked = true;

  /**@type {string[]}*/
  #content = [];

  unlock() {
    this.locked = false;
  }
  lock() {
    this.locked = true;
  }

  // if locked, throws an error
  get content() {
    if (this.locked) throw new Error("Locked!");
    return this.#content;
  }
})();

/**
 * unlock box, execute fn, lock box again
 * box should be locked again, even if fn() throws exception
 * @param {()=>void} fn
 * @returns {void}
 */
function withBoxUnlocked(fn) {
  // if the box is already unlocked, do not lock it afterward
  const boxLockedState = box.locked;

  // unlock the box
  box.unlock();

  try {
    fn();
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
    }

    // pass the exception up for the external try and catch
    throw e;
  } finally {
    // close the box on fail or success
    // check box original state
    if (boxLockedState) {
      // locked = true
      // unlocked = false
      // we lock it, only if was locked originally
      box.lock();
    }
  }
}

// unlock it before
// box.unlock();

withBoxUnlocked(() => {
  const res = box.content;

  console.log(res);
  console.log("box state in callback");
  console.log(box); // {locked: false}
});
console.log(box); // {locked: true}

// if callback throw error
try {
  withBoxUnlocked(() => {
    throw new Error("we are fucked! abort!");
  });
} catch (e) {
  if (e instanceof Error) console.log(e.message);
}
// even with the exception, we still locked the box
console.log(box); // {locked: true}
