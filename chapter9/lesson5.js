//Chapter 9: Greed, Dynamic Patterns, and Parsing

function stripComments(code) {
  // greedy
  //   return code.replace(/\/\/.*|\/\*[^]*\*\//g, "");

  // non greedy , fix
  return code.replace(/\/\/.*|\/\*[^]*?\*\//g, "");
}

console.log(stripComments("1 + /* 2 */3"));
// → 1 + 3

console.log(stripComments("x = 10;// ten!"));
// → x = 10;

console.log(stripComments("1 /* a */+/* b */ 1"));
// → 1  1

// add a ?, to make non greedy
const regex = /\/\*[^]*?\*\//g;

const text = "1 /* first */ + /* second */ 1";

console.log(text.replace(regex, ""));
// "1  +  1"

`
\/\/.*       // Single-line comment
|            // OR
\/\*[^]*?\*\/ // Multiline comment
`;

{
  // const regex = /\/\*[^]*?\*\//g;

  // explain above regex
  `
  # first, this is js multiline comment, /**/
  # \/ => /
  # \* => literal *
  # [^] => negate, without any char after, grabs any char, even new line
  # *? => repeat: [^] , zero or more
  # \* \/ => closing js comment
  #/g => find all matches, when used with replace() and so on...
  
  ? => this make it not greedy => so, if between two comments there is a char
  /**/ fuck /**/
  so, it does not remove the 'fuck'
  `;
}

{
  // search for username, inside of some text
  let name = "harry";

  // regex inside string , needs two \\ eg: (^|\\s)
  let regex = new RegExp(
    "(^|\\s)" + name + "($|\\s)", // regex pattern
    "gi", // flags
  );

  console.log(regex.test("Harry is a dodgy character."));
  // true
}

{
  // string.search(), also can take regex
  // it finds the first substring matching the regex
  // \S find some char that is not a whitespace
  console.log(" word".search(/\S/)); // 1
  console.log("fuck1234".search(/[0-9]/)); // 4

  // returns -1 , if can not find it
  console.log("  ".search(/\S/)); // -1

  // g :: global
  // y :: sticky

  const pattern = /y/g;

  // start the search at index 3
  pattern.lastIndex = 3;

  const match = pattern.exec("xyzzy");

  // then:: if you use y and g flags, there is a prop, called lastIndex
  console.log(match.index); //4
  console.log(pattern.lastIndex); //5 => one index ahead of the first occurrence

  const sticky = /abc/y;
  sticky.lastIndex = 4; // start search index
  // with sticky, pattern should start from the start search index

  console.log(sticky.exec("xyz abc")); // 'abc'

  //do not use the same regex, with g or y and lastIndex , cause: js sets the lastIndex as it moves
}

{
  // match and matchAll

  // string methods for finding matches

  // with /g => returns an array of all the occurrences
  console.log("fuckinfuck".match(/fu/g));
  // ["fu", "fu"]

  let input = "A string with 3 numbers in it... 42 and 88.";

  // gives you access to the capturing group and position
  // matchAll , requires /g regex
  let matches = input.matchAll(/\d+/g);

  for (let match of matches) {
    console.log("Found", match[0], "at", match.index);
    // found 3 at 14
  }

  console.log();
  console.log();
}
