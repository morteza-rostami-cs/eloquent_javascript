// look ahead assertions

// (?=pattern)  // positive look-ahead
// (?!pattern)  // negative look-ahead

// e immediately after a
//  e is not included, it is just required for the match
console.log(/a(?=e)/.exec("fuckae")); // a at index[4]

// negative
// after a should not be a space
console.log(/a(?! )/.exec("a b")); //null

// number followed by one of these names
// after \d+ , there is also a literal space
// s? , s is optional
let animalCount = /\d+ (pig|cow|chicken)s?/;

console.log(animalCount.test("15 pigs"));
// → true

console.log(animalCount.test("15 pugs"));
// → false

// string.replace()

// replace the first occurrence
// returns a new string
console.log("papa".replace("p", "$")); // $apa

// replace all occurrences of fuck
// g, is the global flag
console.log("fuckthisfuck".replace(/[fuck]+/g, "g")); // gthisg

// replace the first fuck
console.log("fuckthisfuck".replace(/[fuck]+/, "g")); //gthisfuck

// .replace() call back function

// our goal is:: to subtract from the items:
// 1 lemon and so on...
// and adjust the s at the end for plural and so on
// output: no lemon, 1 cabbage, and 100 eggs
let stock = "1 lemon, 2 cabbages, and 101 eggs";

// it runs this, on each pair of (1 lemon) and so on
function minusOne(
  match, // full match
  amount, // group 1, digits
  unit, // group2, unit, eg: lemons
) {
  // subtract 1 from all amounts
  amount = Number(amount) - 1;

  // edit unit, by , no for zero, and remove s for 1
  if (amount == 1) {
    // only one left, remove the 's'
    unit = unit.slice(0, unit.length - 1);
  } else if (amount == 0) {
    amount = "no";
  }

  return amount + " " + unit;
}

// (\d+)
console.log(stock.replace(/(\d+) (\p{L}+)/gu, minusOne));
// → no lemon, 1 cabbage, and 100 eggs

//=============

// capture a group of digits
console.log(/(\d+)/gu.exec("123 fuck 12")); // 123
// \p{L}+ => unicode letters
// gu => global, get all occurrences
// u => unicode
console.log(/(\p{L}+)/gu.exec("10 ff, 10 gg")); // ff
console.log(/(\d+) (\p{L}+)/gu.exec("10 ff, 10 gg")); //10 ff
