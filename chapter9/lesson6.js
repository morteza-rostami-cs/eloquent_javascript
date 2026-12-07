// ================== emoji regex unicode problem

// regex without /u => unicode => reads two (code units) for each emoji => we are looking for exact 3 apples
console.log(/🍎{3}/.test("🍎🍎🍎"));
// false

// just use /u => and now , regex reads complete unicode, code point
console.log(/🍎{3}/u.test("🍎🍎🍎"));
// true

// matching any unicode char
console.log(/<.>/u.test("<🌹>")); //true

`
8. Regular expression cheat sheet
Here is the chapter's summary, organized by category.
Basic matching
| Pattern | Meaning |
|---|---|
| /abc/ | Exact sequence abc |
| /[abc]/ | Any one of a, b, c |
| /[^abc]/ | Any character except a, b, c |
| /[0-9]/ | Any digit from 0 to 9 |
| /a|b|c/ | Either a, b, or c |
| /(abc)/ | Capturing group |
Repetition
Pattern	Meaning
/x+/	One or more x
/x+?/	One or more x, nongreedy
/x*/	Zero or more x
/x*?/	Zero or more x, nongreedy
/x?/	Zero or one x
/x{2,4}/	Between 2 and 4 x

Special character classes
Pattern	Meaning
\d	Digit
\w	Word character
\s	Whitespace
.	Any character except line terminators
\p{L}	Unicode letter (requires u or v)

Positions and assertions
Pattern	Meaning
^	Beginning of input
$	End of input
\b	Word boundary
\B	Non-word boundary
(?=a)	Positive lookahead: next comes a

Flags
Flag	Meaning
g	Global matching
i	Case-insensitive
m	Multiline anchors
s	Dot matches line terminators
u	Unicode-aware mode
y	Sticky matching


9. JavaScript regex methods — Final reference
Method	            Belongs to	Purpose
regex.test(string)	RegExp	Returns true or false
regex.exec(string)	RegExp	Returns detailed match information
string.match(regex)	String	Finds matches
string.matchAll(regex)	String	Finds all matches with groups and indexes
string.search(regex)	String	Returns first match position
string.replace(regex, replacement)	String	Replaces matches
string.split(regex)	String	Splits a string using a pattern
`;
