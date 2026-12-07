// chapter 9 :: exercises

// regexp Golf

// write a regular expression,
// match strings, containing the given pattern
// and rejects the ones that do not
// basically:: not match the entire string, just find a match some where in there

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
