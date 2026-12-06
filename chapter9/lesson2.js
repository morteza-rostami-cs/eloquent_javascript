// groups, matching and replacement

//one or more => sequence (abc)

// one or more (bo)
console.log(/(bo)+/.test("bo")); // t
console.log(/(bo)+/.test("bobo")); // t
console.log(/(bo)+/.test("bobobo")); // t
console.log(/(bo)+/.test("b3")); // false

// i => case insensitive
console.log(/(foo)+/.test("Foo")); //false
console.log(/(foo)+/i.test("Foo")); //true

// exec => what text matched and what is the index, inside the string?

// exec
// returns, null if no match found
// returns, and array with info about the match

// find one or more digits inside the string
const match = /\d+/.exec("one two 100");

if (match !== null) {
  // finds the first occurrence of a digit inside the string
  console.log(match);
  //[ '100', index: 8, input: 'one two 100', groups: undefined ]

  // it is an array, but some indexes keys are, strings
  console.log(Array.isArray(match)); // true
  // start index
  console.log(match[0]); // 100
  console.log(match["index"]); //8
  // also
  console.log(match.index); //8
  console.log(match["input"]);
  console.log(match["groups"]);
} else {
  console.log("not found");
}

//match, one digit or more
console.log("one two 100".match(/\d+/));
//[ '100', index: 8, input: 'one two 100', groups: undefined ]

// so, it returns the same shit!! we can call it on string though!

// capturing group
// '' => apply the group to what is inside single quote
// () => capturing group
// kinda captures the value inside of (value)
// [^'] => a char that is not a single quote
// * => non-quote char , shows up 0 or more times
const quoted = /'([^']*)'/;
console.log(quoted.exec("she said 'hello'"));
`
[
  "'hello'",
  'hello', <= we get 'hello', if using () grouping
  index: 9,
  input: "she said 'hello'",
  groups: undefined
]
`;

// optional group
// bad, followed by, 0 or one occurrence of 'ly'
console.log(/bad(ly)?/.exec("bad"));
`
[ 'bad', undefined, index: 0, input: 'bad', groups: undefined ]
`;

console.log(/bad(ly)?/.exec("badly"));
`
[ 'badly', 'ly', index: 0, input: 'badly', groups: undefined ]
`;

// one digit or more
// captures the last value of \d, which is 3
console.log(/(\d)+/.exec("123k7"));
`
[ '123', '3', index: 0, input: '123', groups: undefined ]
`;

// capture the entire group of digits, not only the last digit
console.log(/(\d+)/.exec("1234"));
`
[ '1234', '1234', index: 0, input: '1234', groups: undefined ]
`;

// non capturing group
console.log(/(?:na)+/.exec("banana"));
/*
[ 'nana', index: 2, input: 'banana', groups: undefined ]
*/
