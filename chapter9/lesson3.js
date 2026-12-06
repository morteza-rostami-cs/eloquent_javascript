// javascript Date object

// current moment
const date = new Date();
console.log(date);
//2026-12-05T17:16:53.063Z

// creating date for a specific time
//               year, monthIndex, day
// month starts at index 0
// so, 0 => january, 1 => february and... december => 11
const someDate = new Date(2000, 11, 9);
console.log(someDate.toLocaleDateString()); // 12/9/2000

console.log(date.toLocaleDateString());

const d = {
  year: 2009,
  monthIndex: 11,
  day: 9,
  hours: 12,
  minutes: 59,
  seconds: 59,
  milliseconds: 999,
};

function makeDate({
  year,
  monthIndex,
  day,
  hours,
  minutes,
  seconds,
  milliseconds,
}) {
  return new Date(year, monthIndex, day, hours, minutes, seconds, milliseconds);
}

const dd = makeDate(d);
// A JavaScript Date stores its time value as a number of milliseconds relative to the start of 1970 in UTC:

// timestamp in milliseconds
const timestamp = makeDate(d).getTime();

console.log("timestamp: ", timestamp);

// timestamp to Date
console.log(new Date(timestamp));

// now
console.log(new Date().getTime());
// static method, both return now time in milliseconds
console.log(Date.now());

// other methods
console.log(
  dd.getFullYear(),
  dd.getMonth(), // 0 based, month indexing
  dd.getDate(),
  dd.getHours(),
  dd.getMinutes(),
  dd.getSeconds(),
);

// extracting date from string using regex, and creating a date from it
function getDate(string) {
  //   let [_, month, day, year] = /(\d{1,2})-(\d{1,2})-(\d{4})/.exec(string);

  // apply boundaries
  // now, we want a shape like this, 1-12-2000
  const date = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(string);

  if (date === null) return "failed";

  const [_, month, day, year] = date;

  //   console.log(month);

  return new Date(year, month - 1, day);
}

console.log("date==", getDate("1-30-2003"));

// console.log("date==", getDate("1-30-20033"));// fails
// → Thu Jan 30 2003 00:00:00 GMT+0100 (CET)

{
  // ^ start of input , $, end of input
  // the whole string must consist of one or more digits
  const reg = /^\d+$/;
  console.log(reg.exec("013")); // 013
  console.log(reg.exec("013er")); //null

  // string starts with !
  console.log(/^!/.test("!fuck")); // true
}

{
  console.log("*** learning about ^");
  // lets talk about this ^

  // matching the beginning of a string

  // the match must start at the beginning of the string

  const re = /^hi/;

  // so, it must start with 'hi'
  console.log(re.test("hi ali")); // true
  console.log(re.test("ali hi")); // false

  console.log(re.exec("hi bitch")); // hi at index[0]

  // match the beginning of every lines, in a multiline string
  //   if we use m flag
  // be careful, to not have any space in the beginning of each line
  const text = `first line
second line
sex is good
sex is bad
  `;
  console.log(/^sex/m.test(text)); // true

  // using ^ inside of a character class (negate the set)

  // basically:: ^ = not

  //negate the set of elements, so, find any char that is not "abc"
  console.log(/[^abc]/.test("ab")); // false
  console.log(/[^abc]/.test("abc3")); // true

  //match any char , that is not a digit
  console.log(/[^0-9]/.exec("123")); // null
  console.log(/[^0-9]/.exec("123d")); // d at index[3]

  // get anything that is not a white space
  console.log(/[^\s]/.exec(" ali")); // a at index[1]

  // +, makes it to repeat
  console.log(/[^\s]+/.exec(" fuck you")); // fuck at index[1]

  //match any char , that is not letter and number
  //   and it finds first char, that matches
  // use []+ , to grab more char, until hitting the next not true char
  // + , 1 or more occurrence (until: not true again)
  console.log(/[^a-zA-Z0-9]/.exec("f5%$")); // % at index[2]

  //inside a character class [], if caret comes anywhere but the beginning!! it is just a literal ^ character
  // so, here we look for any of these: "f^g"
  console.log(/[f^g]/.test("^")); // true

  // we can also escape it, now it is just a literal
  console.log(/[\^fg]/.test("hi^")); // true

  // escape also, this says: find "^hi", somewhere inside the string
  console.log(/\^hi/.test("g^hi"));

  // match cat at the beginning or dog at anywhere
  // so, if it can, finds cat at the beginning, or finds dog anywhere it can
  console.log(/^cat|dog/.exec("cat")); //cat index[0]
  console.log(/^cat|dog/.exec("hotdog")); // dog index[3]
  console.log(/^cat|dog/.exec("cat and dog")); // cat index[0]

  //use a group, to search for cat or dog, in the beginning
  //begin with cat or dog
  console.log(/^(cat|dog)/.exec("cat")); // cat at index[0]
  console.log(/^(cat|dog)/.exec("dog")); // dog at index[0]
  console.log(/^(cat|dog)/.exec("good dog")); // null

  // now, using ^ and $ => to validate entire string, so to say that from start to end, string should look like this!! not just find it anywhere in string!!

  // ^ start of input
  // $ end of input

  // check entire string, is numeric
  // from start to finish, keep matching digits
  // +, means, 1 or more digits, basically it finds ond and all the consecutive digits
  const numeric = /^[0-9]+$/;
  console.log(numeric.exec("abc123xyz")); //null
  //so, not just find it somewhere in string like this
  console.log(/[0-9]+/.test("abc123xyz")); // true

  // find exactly 5 digits in entire string
  console.log(/^[0-9]{5}$/.test("12345")); // true
}

{
  // so, [] , is fro matching one char, some where in string, with a set of characters
  console.log(/[abx]/.test("g")); // false

  // also, specify a range
  console.log(/[a-f]/.test("d")); // true

  // combine ranges
  console.log(/[a-z0-9]/.test("^")); // false

  /*

   Remember:
   - [ ] matches one character.
   - + matches one or more occurrences.
   - * matches zero or more occurrences.
   - {n} matches exactly n occurrences.
  */

  console.log(/[0-9]+/.exec("12d")); // 12
  console.log(/[0-9]*/.exec("")); //""

  // 3 lowercase letters in a row
  console.log(/[a-z]{3}/.exec("sd3fff")); // fff

  // between 4 to 6 digits, it grabs up to 6 chars
  console.log(/[0-9]{4,6}/.exec("1234567")); // 123456

  // find sequence of abc , consecutive
  // one or more times
  // normally:: abc+ => +, only applies to 'c'
  console.log(/(abc)+/.exec("fuckabcabc")); // abcabc at index[4]

  // search for fuck or duck
  console.log(/(fuck|duck)/.test("i like to fuck a duck")); //true

  // entire string must be either: fuck || duck
  console.log(/^(fuck|duck)$/.test("fuckduck")); // false
  console.log(/^(fuck|duck)$/.test("duck")); // true

  //   capturing group
  // named capturing group
  const date = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
  // captures each group value inside the returning array, eg: year-month-day
  const res = "2023-12-04".match(date);
  console.log(res);
  /*
[
  '2023-12-04', <= full match
  '2023', <= year group
  '12',
  '04',
  index: 0,
  input: '2023-12-04',
  groups: undefined
]
*/
  // use named capturing group, and groups is not undefined
  console.log(res.groups.year); // 2023

  // non capturing group
  // group without capturing values
  // we keep going , because of +
  console.log(/(?:cat|dog)+/.exec("catdogcat")); // catdogcat

  `
  [ 'catdogcat', index: 0, input: 'catdogcat', groups: undefined ]     <= no group value captured
  `;

  //   refer back to a captured group, we capture hi, then we want hi again after the space
  console.log(/(\w+)\s+\1/.exec("hi hi")); // "hi hi"
}

{
  // \b => word boundary , where a word char meets a non-word char, eg: cat cat, or start and end of strings
  console.log(/\bcat\b/.test("cat")); // true
  console.log(/\bcat\b/.test("fuck cat!")); // true
  console.log(/\bcat\b/.test("fuckcat!")); // false
}
