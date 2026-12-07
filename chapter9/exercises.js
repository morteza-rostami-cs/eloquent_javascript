// chapter 9 :: exercises

// regexp Golf

// write a regular expression,
// match strings, containing the given pattern
// and rejects the ones that do not
// basically:: not match the entire string, just find a match some where in there

function regexpGolf() {
  // 1: match strings containing :: car or cat

  console.log(/car|cat/.exec("car")); // car
  console.log(/car|cat/.exec("cat")); // cat
  console.log(/car|cat/.exec("catcar")); // cat
  console.log(/car|cat/.exec("i drive a car")); // car
  console.log(/car|cat/.exec("the cat sleeps")); // cat
  console.log(/car|cat/.exec("cartoon")); // car
  console.log(/car|cat/.exec("cap")); //null

  // 2 :: either pop or prop

  console.log(/pop|prop/.exec("pop"));
  console.log(/pop|prop/.exec("prop"));
  console.log(/pop|prop/.exec("popular"));
  console.log(/pop|prop/.exec("pro")); //null

  // 3:: ferret or ferry or ferrari
  console.log(/ferret|ferry|ferrari/.exec("ferret"));
  console.log(/ferret|ferry|ferrari/.exec("ferry"));
  console.log(/ferret|ferry|ferrari/.exec("ferrari"));
  console.log(/ferret|ferry|ferrari/.exec("ferr")); // null

  //4 :: match a word whose final four letters are 'ious'

  // starts at index[3] and ends on 's'
  console.log(/ious$/.exec("obvious")); // ious

  console.log(/ious$/.exec("delicious")); // index[5]

  console.log(/ious$/.exec("obviously")); // null

  // 5 :: whitespace, followed by punctuation

  // we want :: a whitespace char, immediately followed by one of these: . , : ;
  console.log(/\s[.,:;]/.exec("hi .")); // " ."
  console.log(/\s[.,:;]/.exec("hi ,")); // " ,"
  console.log(/\s[.,:;]/.exec("hi :")); // " :"
  console.log(/\s[.,:;]/.exec("hi ;")); // " ;"
  console.log(/\s[.,:;]/.exec("hi ,world")); // " ,"
  console.log(/\s[.,:;]/.exec("hi,world")); // null

  // 6 :: a word longer that 6 chars
  // any word, containing at least 7 letters

  // \w => this also matches _ and digits

  console.log(/[a-z]{7,}/.exec("elephant"));
  console.log(/[a-z]{7,}/.exec("programming"));
  console.log(/[a-z]{7,}/.exec("orange")); // null
  console.log(/[a-z]{7,}/.exec("planet")); // null
  console.log(/[a-z]{7,}/.exec("beautiful"));

  // 7 :: a word without the letter e or E
  // a word in our string, that neither has e or E

  // console.log(/[^eE]+/.exec("cat"));
  // from start to end, it has to be none, e, E chars
  console.log("cat".match(/^[^eE]+$/));
  console.log("apple".match(/^[^eE]+$/)); // null
  console.log("Elephant".match(/^[^eE]+$/)); // null
  console.log("sky".match(/^[^eE]+$/));
}

// ================================
// Quoting style

// Goal: Replace dialogue quotation marks (single quotes) with double quotes, while leaving apostrophes in contractions unchanged.

// For example, dialogue such as 'Hello there!' should become "Hello there!", but aren't should remain aren't.

// The important distinction is that dialogue quotes appear in pairs, whereas apostrophes in contractions occur inside words.

// use string.replace()

// solution::

// a ' can be 2 different things in english,
//  a quote 'hi', wraps around the word
// a apostrophe => don't, it's , which lives inside the word.

// we want to only change the single quote

// apostrophe, has letters on both sides, eg: don't
// quote no letter at least on one side

// eg: no_letter_'hi, what is up?'_no_letter

// /'(?!\w)|(?<!\w)'/g

// # \w => a-z A-Z 0-9 _

// # for the ending single quote, /'(?!\w)

// # (?!...) => not followed by
// this is a look ahead

// # '(?!\w) => after ' there is not letter or number or _

//(?<!...) — "NOT preceded by"
// look behind operator, peeks the previous char

// (?<!\w) = char before is not a letter/number

// | => ending or starting single quote

`
Left half: '(?!\w)

"A ' that is NOT followed by a letter."

Catches closing quotes and opening quotes at the end of a word:

hello' → next is nothing → matches ✅

' (quote then space) → next is space → matches ✅

Right half: (?<!\w)'

"A ' that is NOT preceded by a letter."

Catches opening quotes:

'hello → before is nothing → matches ✅

'hello → before is space → matches ✅
`;

console.log(`'hello!'`.replace(/'(?!\w)|(?<!\w)'/g, `"`));
console.log(`'i don't know'`.replace(/'(?!\w)|(?<!\w)'/g, `"`));
console.log(`'it's fine,' she said.`.replace(/'(?!\w)|(?<!\w)'/g, `"`));

// ========================
// numbers again

// match numeric string

// supporting these requirements:

// an optional leading + or -
// digits before or after a decimal point
// optional exponent notation (e or E)
// an optional + or - sign in the exponent
// at least one digit somewhere in the number

// also, we need to search for an exact pattern , and not just somewhere inside of the string

// optional, stuff after decimal point => (\.\d+)?
const numeric = /^[-+]?\d+(\.\d+)?([eE\+\-]+)?\d+$/;
console.log("12".match(numeric));
console.log("-2".match(numeric));
console.log("3.4".match(numeric));
console.log("2.5e+4".match(numeric));
console.log("2.5e-4".match(numeric));
console.log("5e-".match(numeric)); // null
console.log("5e".match(numeric)); // null
