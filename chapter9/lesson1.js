// chapter 9:: regular expressions

// two ways to create regex
let reg1 = new RegExp("abc");
// regular expression literal
let reg2 = /abc/;

console.log(typeof reg1); // object

// test if, in a str , we have a continuous string of abc
console.log(reg1.test("abc")); //true
console.log(reg2.test("1bc")); // false

//+ is a special char
// we can escape with with \

const aPlus = /A\+/;
console.log(aPlus.test("A+")); // true

// without the \ slash
// means:: if, there is one or more A
const reg3 = /A+/;
console.log(reg3.test("A"));

{
  // search for a forward slash, by escaping it
  const slash = /\//;
  console.log(slash.test("a/b")); // true

  //  \d => check for a digit
  const re1 = new RegExp("\\d");
  // use 2 back slashes, cause: we need to escape it in string,
  // in regex, /\d/ => but in string, \n slash is special char, and we need to escape it
  console.log("\\d", re1.test("4")); // true

  // hash any digits
  const re2 = /\d/;
  console.log(re2.test("45")); // true
}

{
  const re = /abc/;
  console.log(re.test("fuckabc")); //has abc , one after the other

  // character set or character class []

  // so, search for any digit in this list
  const re1 = /[0123456789]/;
  console.log(re1.test("fuck 1")); // true

  // short hand for, character range
  // order is based on unicode chars order
  console.log(/[0-9]/.test("fucker 0")); //true

  // search for any digit \d 0-9
  console.log(/\d/.test("sdf8")); // true

  // word character group => A-Z, a-z, 0-9
  console.log(/\w/.test("@")); // false
  console.log(/\w/.test("45")); // true
  console.log(/\w/.test("a")); // true

  //white space, space, tab, newline ...
  console.log(/\s/.test(" ali")); // true

  // uppercase , inverts the group,
  // eg: \d , digits => \D , not a digit
  console.log(/\D/.test("3")); // false

  // chars that are not: 0-9, a-z, A-Z
  console.log(/\W/.test("&")); //true

  // not a whitespace
  console.log(/\S/.test(" ")); // false

  // . => a.b is a_b , so, the mid char can be any
  console.log(/a.b/.test("a_b")); //true
  console.log(/a.b/.test("a b")); //true
  console.log(/a.b/.test("agb")); // true

  // date and time format
  let dateTime = /\d\d-\d\d-\d\d\d\d \d\d:\d\d/;

  console.log(dateTime.test("01-30-2003 15:20")); //true
  // it finds the pattern, somewhere in the string
  console.log(dateTime.test("01-30-2003 15:20_fuck")); //true

  // so, inside set [.] , . means:: literal .
  // one digit or one literal period
  // so, at least, one digit or one .
  console.log(/[\d.]/.test("4")); // true
  console.log(/[\d.]/.test("s")); // false
  console.log(/[\d.]/.test(".")); // true

  // inside set[+], + means: literal plus
  console.log(/[+]/.test("s+")); // true

  // ^ immediately inside [], means: not or invert the set/range

  console.log(/[01]/.test("a0")); //true
  const nonBinary = /[^01]/;
  // at least one char, that is ot 0 or 1
  console.log(nonBinary.test("1101")); //false

  // \w does not support letters in other languages, eg: ß
  console.log(/\w/.test("ß")); // false

  // match a unicode letter!! could be a letter in other languages
  console.log(/\p{L}/u.test("ß")); // true
  //  unicode number
  console.log(/\p{N}/u.test("4")); // true

  //unicode punctuations, eg: ! , .
  console.log("\n", /\p{P}/u.test(".")); //true
  console.log(/\p{P}/u.test("!")); // true
  console.log(/\p{P}/u.test(",")); // true
  console.log(/\p{P}/u.test("@")); //  true
  console.log(/\p{P}/u.test("^")); // false

  //upper case P, inverts unicode property

  //   not a letter
  console.log(/\P{L}/u.test("!")); // true

  console.log(/\p{N}/u.test("٣"));
}

// quantifiers

`
+ => one or more
* => zero or more

? => zero or one

{n} => exactly n
{n,m} => from n through m (range)
{n,} => n or more

`;

// one or more digit
console.log(/\d+/.test("dfd")); //false

// using single quote, search inside the single quote
// so, it wants to find a digit inside the single quote
console.log(/'\d+'/.test("''a3")); // false

console.log("=");
// so, zero b or many
console.log(/job*/.test("jo")); // zero or more digits (true)
console.log(/job*/.test("jobbbb")); // zero or more digits (true)

// zero or one
// k? => k is optional => so we can omit k
console.log(/fuck?er/.test("fucer")); //true
console.log(/fuck?er/.test("fucker")); //true

// 4 digits, some where in the string
console.log(/\d{4}/.test("1234a")); //true

// range, at least 2 digit, at most 4 digit, some where in string
console.log(/\d{2,4}/.test("1")); //false
console.log(/\d{2,4}/.test("100sdf")); //true

let dateTime = /\d{1,2}-\d{1,2}-\d{4} \d{1,2}:\d{2}/;

console.log(dateTime.test("1-30-2003 8:45"));
// → true

// 5 or more digits, some where in string

console.log(/\d{5,}/.test("12345"));
// → true

console.log(/\d{5,}/.test("123456789"));
// → true

console.log(/\d{5,}/.test("1234"));
// → false
