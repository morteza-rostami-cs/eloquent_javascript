import { SCRIPTS as Scripts } from "./scripts.js";

// chapter 5 workout

// ===============================
// Flattening

// use reduce() in combo with concat(),
// to flatten an array of arrays into a single array
// that has all the elements of the original array
{
  const arr = [
    [1, 2, 3],
    [4, 5, 6],
  ];

  const flat = arr.reduce((acc, arr) => {
    // combine the accumulated array with the current array
    return acc.concat(arr);
    // start with an empty array
  }, []);

  console.log(flat);
}

// const a = [1, 2, 3];

// returns a new array
//[ 1, 2, 3, 33, 44 ]
// console.log(a.concat([33, 44]));

// ===============================
// your own loop

// write a higher order function called loop(),
// similar to traditional for loop
//func takes:
// start value: loop begins with this value
// test function: check current value and if condition false, stop the loop
// update function, in each loop , takes the current value and produces a next value
// body function, everything that happens in each iteration, receives the current value

function loop(
  value, // start loop value
  test, // loop condition
  update, // next value
  body, // do something with value
) {
  // keep going as long as test is true
  while (test(value)) {
    // do something with the value, print, calc something
    body(value);

    // eg: increment of decrement and so on
    // produces the next value
    value = update(value);
  }
}

// increment and print value
loop(
  0,
  (v) => v < 5,
  (v) => (v += 1),
  (v) => console.log(`value: ${v}`),
);

// counting down
loop(
  5,
  (v) => v > 0,
  (v) => (v -= 1),
  (v) => console.log(v),
);

// increment by 2
loop(
  2,
  (v) => v < 10,
  (v) => (v += 2),
  (v) => console.log(v),
);

// ===============================
// everything

// write a func every()
// returns true => when condition is true for every single array element
// takes: an array, predicate func

const a1 = [1, 2, 3, 4];
const a2 = [1, -2, 3, 4];

// version 1: using loop
function every(
  arr, // array
  predicate, // condition for each element
) {
  for (let el of arr) {
    // true passes, false: one element did no pass the test
    if (!predicate(el)) {
      // return false, even for one element
      return false;
    }
  }

  // empty array => return true (vacuous truth)
  //   An empty array has no elements that violate the condition. Therefore, the statement is considered true.
  return true;
}

console.log(every(a1, (el) => el > 0)); //true
console.log(every(a2, (el) => el > 0)); //false
console.log("==");
console.log(every([], (el) => el > 0));

// check if all elements are even
console.log(
  every([2, 4, 6, 8], (el) => {
    return el % 2 === 0;
  }),
);

{
  // version 2: using .some() method

  function every(arr, predicate) {
    const res = arr.some((el) => {
      // basically: if condition is true for all, we return all false
      // then: if even predicate() is false for one element, some() returns true
      const r = !predicate(el);
      // console.log("-", r);
      return r;
    });

    // if all false, we return true
    return !res;
  }

  console.log("==");
  console.log(every(a1, (el) => el > 0)); //true
  console.log(every(a2, (el) => el > 0)); //false
  console.log(every([], (el) => el > 0)); //false

  console.log(
    every([2, 4, 6, 8, 1], (el) => {
      return el % 2 === 0;
    }),
  ); // false
}

// ===============================
// dominant writing direction

// a function that, computes the dominant writing direction in string of text
// script.direction
// ltr, rtl, ttb (top-to-bottom)

// so, the string passed in might have different chars, belong to different scripts, eg: en, persian, arabic...

// for a string containing::
// 8 ltr chars/codes
// 5 rtl chars
// 2 ttb chars

// dominant dir is => ltr

// search code and return the boolean

// find and return a script
function search(scripts, code) {
  // script.ranges
  for (let script of scripts) {
    const ranges = script.ranges;
    // to, excluded
    const found = ranges.some(([from, to]) => code >= from && code < to);

    if (found) return script;
  }
  return null;
}

// console.log(search(Scripts, 121));

// count chars based on direction
function countCharsDir(text) {
  const counts = []; // [{name, dir, count}]

  // get each text char
  for (let char of text) {
    const code = char.codePointAt(0);
    let dir = null;

    //  console.log(code);
    // search the code and get the script
    const script = search(Scripts, code);
    //  console.log(script.name);

    // if script === undefined => set name = "none"
    if (!script) {
      dir = "none";
    } else {
      dir = script.direction;
    }

    // see if we already pushed the script name
    //  we find by direction => so we increment count for direction => script.direction === "rtl" => {dir: "rtl", count: +1} goes up
    const known = counts.find((obj) => obj.dir === dir);
    //  console.log(known);

    //  have not pushed yet
    if (!known) {
      // skip direction for {name: "none", dir: undefined, count: }
      counts.push({ dir, count: 1 });
    } else {
      known.count++;
    }
  }

  // only return scripts that we found, based on text chars
  return counts.filter((el) => el.dir !== "none");
}

function writeDirection(str = "hello مرحبا") {
  // find and count the char per script
  // {name: "en", dir: "rtl", count: x}
  const counts = countCharsDir(str);

  // no script found
  if (!counts.length) return null;

  // dominant direction, simply: direction with more chars
  let largest = counts[0];

  for (let el of counts) {
    // find larger
    if (largest.count < el.count) {
      largest = el;
    }
  }

  // how many directions have the same count
  let largestCount = 0;
  counts.forEach((el) => {
    if (el.count === largest.count) largestCount++;
  });

  // all directions have the same count
  // more that two dir have the same count => we assume there is no dominants
  if (largestCount > 1) return null;

  // return script.direction , with highest count
  return largest.dir;
}

const dominantDir = writeDirection();
console.log(dominantDir);

{
  // go over string: "text" and search each char/unicode in scripts
  // make an array of objects with count and so on: {name, dir, count}
  function countChars(text) {
    const counts = []; // [{name, dir, count}]

    // get each text char
    for (let char of text) {
      const code = char.codePointAt(0);
      let name = null;

      //  console.log(code);
      // search the code and get the script
      const script = search(Scripts, code);
      //  console.log(script.name);

      // if script === undefined => set name = "none"
      if (!script) {
        name = "none";
      } else {
        name = script.name;
      }

      // see if we already pushed the script name
      const known = counts.find((arr) => arr.name === name);
      //  console.log(known);

      //  have not pushed yet
      if (!known) {
        // skip direction for {name: "none", dir: undefined, count: }
        counts.push({ name, dir: script?.direction, count: 1 });
      } else {
        known.count++;
      }
    }

    // only return scripts that we found, based on text chars
    return counts.filter((el) => el.name !== "none");
  }
  // const a = countChars("Hello مرحبا");
  // console.log(a);
}
