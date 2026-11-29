import { SCRIPTS as Scripts } from "./scripts.js";

// processing a data set

console.log(Scripts?.[0].living);

// our own filter function
function filter(
  array, // array we search
  fn, // run this test on each item
) {
  const passed = [];

  for (let item of array) {
    // if item passed our check/test
    if (fn(item)) {
      passed.push(item);
    }
  }
  return passed;
}

const living = filter(Scripts, (item) => item.living);
console.log(living.length); // 83

// use the built-in array filter
const live = Scripts.filter((item) => item.living);
console.log(live.length); //  83

// map

// our version
// run some operation on each item, and push the changed item ,into a new array
function map(array, transform) {
  const mapped = [];

  for (let el of array) {
    const value = transform(el);
    mapped.push(value);
  }
  return mapped;
}

// get rtl languages
const rtl = Scripts.filter((s) => s.direction === "rtl");

// now map the array into an array of language names
const rtlLangs = map(rtl, (s) => s.name);

console.log(rtlLangs);

//reduce
// combine a collection into one single result
// we accumulate or keep track of a single value

function reduce(
  array, // our array
  combine, // combine current element with current value
  start, // starting value
) {
  // we update this value for each item, eg: sum
  let current = start;

  for (let el of array) {
    // reassign with new value
    current = combine(current, el);
  }
  return current;
}

const values = [1, 2, 3, 4, 5];

// do a sum
function sum(current, el) {
  return current + el;
}

// start from adding to zero
console.log(reduce(values, sum, 0));

{
  // by default, it takes index[0] as the start value.
  // and starts combining from index[1]
  const sum = [1, 2, 3].reduce((a, b) => a + b);

  console.log(sum); // 6
}

{
  console.log("==");
  const sum = [1, 2, 3].reduce(
    (
      prevValue, // accumulate or store result here, start with start value
      currentValue, // current element
      currentIndex, // current index of array
      array, // our full array we processing
    ) => {
      console.log(`prev value: ${prevValue}`);
      console.log(prevValue, currentValue, currentIndex, array);
      console.log("==");

      return prevValue + currentValue;
    },
  );
}

`
# for getting the number of chars, in entire language/script
# calc the distance [from, to], for each array inside ranges
# then add them up
ranges: [
      [125184, 125259],
      [125264, 125274],
      [125278, 125280],
    ],
`;

// count uni code , code points in each scripts.ranges
function countChars(script) {
  const ranges = script.ranges;
  // count of chars in each ranges array
  let count = 0;

  // loop through 2d array, ranges
  // [from, to] => to - zero
  // [125184, 125259],
  count = ranges.reduce((store, [from, to]) => {
    return store + (to - from);
  }, 0);
  //   console.log(count);
  return count;
}

// find the script with most chars
function findScriptWithMostChars(scripts) {
  // no start value passed, means: it uses the first element
  const script = scripts.reduce((aScript, bScript) => {
    // aScript is always the current bigger one
    // as we loop over every single element, if we find a bigger than that, we assign it
    if (countChars(aScript) > countChars(bScript)) {
      return aScript;
    } else {
      return bScript;
    }
  });
  //   console.log("ff", script);
  return script;
}

const script = findScriptWithMostChars(Scripts);
// console.log(script);
// console.log(countChars(script));

// console.log(countChars(Scripts[4]));

//find the script with most chars, using a custom function

function findScriptWithLargestChars(scripts) {
  // assume the first one is the largest
  let largest = scripts[0];

  // skip index[0]
  for (let i = 1; i < scripts.length; i++) {
    // current script
    const script = scripts[i];

    if (countChars(largest) < countChars(script)) {
      largest = script;
    }
  }

  return largest;
}
console.log(findScriptWithLargestChars(Scripts).name); //Han

{
  function findScriptWithLargestChars(scripts) {
    let largest = null; // script

    for (let script of scripts) {
      //if null OR found a script with larger number of chars
      if (largest === null || countChars(largest) < countChars(script)) {
        largest = script; // reassign largest script
      }
    }

    return largest;
  }

  //   console.log(findScriptWithLargestChars(Scripts));
}

{
  // average year for living scripts

  const livingScripts = Scripts.filter((s) => s.living);

  // an array of all years for livings scripts
  const livingYears = livingScripts.filter((s) => s.year);

  // average function
  function average(arr) {
    const sum = arr.reduce((acc, s) => acc + s.year, 0);
    //  console.log(sum);
    return sum / arr.length;
  }

  // average living year
  const averageYear = Math.round(average(livingYears));

  console.log(averageYear);
}

// given a unicode code point, 2342342
// find the script that includes that code in it's range

function characterScript(code) {
  // scripts[0].ranges[0]
  /*
ranges = [
   [1, 10],
   [14, 20],
]
*/
  //   let target = null;

  //   for (let script of Scripts) {
  //     const ranges = script.ranges; // array
  //     for (let [from, to] of ranges) {
  //       // to is excluded
  //       if (code >= from && code < to) {
  //         target = script; // found script
  //       }
  //     }
  //   }

  for (let script of Scripts) {
    // .some(), if it is even true for one element
    if (
      script.ranges.some(([from, to]) => {
        return code >= from && code < to;
      })
    ) {
      return script;
    }
  }

  return null;
}

console.log(characterScript(121).name);

// unicode, represent chars by code points
// js stores strings as sequences of 16-bit values => called:: code units
// some, code points => get 1 code units
// some other, get more code units

const horseShoe = "🐴👟";

console.log("========**");
console.log(horseShoe.length); // 4
console.log(horseShoe[0]); // invalid (not complete bytes)
// get the code for start of emoji
console.log(horseShoe.charCodeAt(0)); // 55357

console.log("===");

for (let i = 0; i < horseShoe.length; i++) {
  console.log(horseShoe.charCodeAt(i));
}
/*
unit codes for js bytes
55357
56372
55357
56415
*/

console.log("==");

// code point for complete emoji
console.log(horseShoe.codePointAt(0)); // 128052 (emoji unicode)
console.log(horseShoe.codePointAt(1)); // 56372 (byte/code unit)
console.log(horseShoe.codePointAt(2)); // 128095 (emoji unicode)
console.log(horseShoe.codePointAt(3)); // 56415 (byte)
// console.log(typeof horseShoe.codePointAt(4)); // undefined

// console.log(horseShoe);

// utf-16
// is 16 bits => 1 bytes is 8 bits => so: 2 bytes
// utf-16, takes 2 bytes
// we call this 16 bits => or 2 bytes => code units
// normal chars like 'a' , might take, 1 code units or 2 bytes

const ch = "A";
console.log(ch.length); //1
console.log(ch.codePointAt(0)); // 65

const emo = "A😀";

// 2 unicode code points => but 3 js code units(utf-16)
console.log(emo.length); // 3
console.log(emo.codePointAt(0)); //65 (unicode)
// so, if it can find a the full unicode from starting index, it returns it
console.log(emo.codePointAt(1)); //128512 (unicode)
// if not, it just returns the unit code, for utf-16, which is 2 bytes of the emoji, (in this case the last 2 bytes)
// using codePointAt() , on an index that is not the first (unit code index) of the string, returns the code unit and not the unicode (code point)
console.log(emo.codePointAt(2)); //56832 (code unit)

//charCodeAt() returns one UTF-16 code unit.

// codePointAt() returns the Unicode code point when it encounters a valid surrogate pair at the specified index. Otherwise, it returns the individual code unit's value.

// we can use charCodeAt - to get the unicode
console.log(emo.charCodeAt(1)); // 55357
console.log(emo.charCodeAt(2)); // 56832 <= same as before

// convert emoji unicode code point to => string
console.log(String.fromCodePoint(emo.codePointAt(1))); //string emoji

// convert string to unicode
// break string to array of chars, the process each char
const points = [...emo].map((char) => char.codePointAt(0));
console.log(points);
// [ 65, 128512 ]

const roseDragon = "🌹🐉";
console.log(roseDragon.length); // 4

// for of loop => already handles the unicode code point and converting if to string
let inx = 0;
for (let el of roseDragon) {
  console.log(el);
  //  code point
  // (0) => cause: we only need the first index of a string to get the unicode, even if contains an emoji
  console.log(el.codePointAt(0));

  inx++;
}

// so it only loops the unicode chars, not the underlying utf-16 unit codes
console.log(inx); // 2

// =================
// we can for of loop over a string, get code points and search for it in our scripts, return the scripts that has it ,within its range

// a function
// returns: [{name: "script_name", count: 23}]
// we want a function, that takes a string, and a callback
// we go over the string
// and call the callback for each char
// call back searches some other scripts array, and returns the name of script
// the end goal is to basically:: have [{name: "persian", count: 2}] , meaning:: two of our unicode chars inside the string belong to this script/language

console.log("==");
function countBy(
  text,
  groupName, // does scripts or any data filtering and returns a name
) {
  const counts = []; // [{name: x, count: x}]

  // loop over the string
  for (let char of text) {
    // send the char and return script name
    const name = groupName(char);

    // check if we already have this name in counts
    // know = {name: , count: }
    const known = counts.find((obj) => {
      return name === obj.name;
    });

    // if do not have the name ,include and set count = 1
    if (!known) {
      counts.push({ name, count: 1 });
    } else {
      // name exists, meaning: we found it for some other char in our string
      known.count++;
    }
  }

  return counts;
}

// console.log(
//   countBy("abad", (str) => {
//     return str === "a";
//   }),
// );

// a func, that counts chars in scripts (by unicode)
// given : "some arabic string"
// {name: "arabic", count: 4}
// calc the percentage of each language used in our text
// 50% arabic 50% persian

function textScripts(text) {
  // find and count chars in each script
  // get something like: {name: "english", count: 3},
  // meaning: in our text, 3 unicode chars are from english chars
  let scripts = countBy(
    text,
    //this callback searches for unicode_char inside script.ranges, if we find it we return the script.name
    // and store it in {name: , count: }
    (char) => {
      const code = char.codePointAt(0); // unicode
      // search script.ranges with a code
      // returns: script or null
      const script = characterScript(code);

      // if script, return script.name
      // if null, return "none"
      // "none" in case our code was not found in any script.ranges
      return script ? script.name : "none";
    },
  );

  // filter "none"s, so, we only have the found scripts
  //scripts = [{name, count}]
  scripts = scripts.filter((s) => s.name !== "none");
  //   console.log(scripts);

  // we need total char found count!!
  const total = scripts.reduce((a, { count }) => a + count, 0);

  // in case, none of our chars are inside Scripts
  if (total === 0) return "no scripts found";

  // percentage of chars in each language, in our text
  // eg: 10% english, 20% latin
  const percentages = scripts.map(({ name, count }) => {
    // part * 100 / total
    // any decimal * 100 , shift dec point to the right
    // 0.5 * 100 = 50% => shift twice to right
    // 1/2 * 100/1 = 1*100/2*1 = 100/2 = 50%
    // if you think 100/1 => numerator/parts * 100 , makes sense!!
    const percentage = (count * 100) / total;
    return `${Math.round(percentage)}% ${name}`;
  }); //array strings

  // join the array of string to a string
  return percentages.join(", ");
}

// this is our text
console.log(textScripts('英国的狗说"woof", 俄罗斯的狗说"тяв"'));
