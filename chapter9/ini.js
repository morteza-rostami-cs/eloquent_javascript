//@ts-check
import { readFileSync } from "node:fs";
// import init from "ini"

// read and convert an .ini file to js object

/*
ini file rules:

- blank lines are ignored
- lines starting with ; are comments
- lines wrapped in [ and ] define a section
- lines with an alphanumeric identifier followed by = define a setting
-anything else is invalid


*/

// read the .ini file

// absolute path to current file
// console.log(import.meta.url);
//file:///home/apax/__unfuck/done/eloquent_javascript/chapter9/ini.js
const filePath = new URL("./fuck.ini", import.meta.url);
const text = readFileSync(filePath, "utf8");

// console.log(typeof text); // string

// split the file into an array of lines
// \n ✅ (no \r, that's fine — it's optional)
// \r\n ✅ (there is an \r, great — it was allowed)

// x? => means: zero or one occurrence of x => so, x is optional

// Linux:   \n
// Windows: \r\n

// so, in windows, line break is \r\n => so, our regex has an optional \r
// \r? => means :: \r is optional, can be there or not.
// but, finally :: we split our file_text at line breaks, and get each line of .ini file inside an array
/**@type {string[]} */
const lines = text.split(/\r?\n/);

// console.log(lines);

// ok, so our .ini file has these things::

// name=something => property
// [something] => section
// blank lines => ignore them
// ; => a comment
// anything else is invalid

//lets get the property lines => /^(\w+)=(.*)$/

// explain this regex:: /^(\w+)=(.*)$/

// ^ and $
// first of all, our pattern covers from, ^, start to $, end of our string, so no extra thing!! string should be exactly like our pattern

// =, this in middle our groups, is a literal char
// meaning: name=value , there has to be a = in the middle

// (), capture group, save whatever match the pattern inside, in separate variables

// \w+
// one or more work chars (letters)

// \w
// a word char is => letters (a-z) (A-Z) (0-9) and underscore _

// x+
// one of more x , here x = letters

// so we get, things like: color, age, user_name, abc123

// now, the other group =(.*)$

// .
// any char, except line break

// *
// zero or more (anything, including nothing at all), so instead of returning null , returns: empty or something

//"The whole line must be: [some word characters] then = then [anything]. Save the word part in box 1, save the rest in box 2."

// section check?
// /^\[(.*)\]$/

// ^
// start of text (str[0] position)

// \[ \]
// escaping this [], so, we can used it as literal, for our [section]

// (.*)
// capture group, anything char, except line break, even empty!

// ============== blank line or comment
// /^\s*(;|$)/

// ^
// start of text

// \s*
// white space, " " or \t etc. and zero or more
// basically, spaces or tab or nothing on this line. so, space or tab are optional!!

// after whitespaces ::

// (;|$)
// group of

// ;
// ini comment

// |
// means or

// $
// means end of line

// Comment line → " ; this is a comment" (spaces, then ;)

// Blank line → "" or " " or "\t" (only whitespace, then line ends)

/*
# js object shape
{
  name: "Vasilis",

  address: {
    city: "Tessaloniki",
    country: "Greece"
  },

  database: {
    host: "localhost",
    port: "5432"
  }
}
*/

/**
 * parse .ini file text into js object
 * @param {string} text - ini file text
 * @returns {any}
 */
function parseINI(text) {}

const props = [];
const sections = [];

for (let line of lines) {
  const prop = line.match(/^(\w+)=(.*)$/);
  const section = line.match(/^\[(.*)\]$/);
  const blankOrComment = line.match(/^\s*(;|$)/);

  // check for a property line
  if (prop) {
    props.push(prop);
  } else if (section) {
    sections.push(section);
  } else if (blankOrComment) {
    console.log("blank or comment");
    continue; // skip those
  }
}

console.log(props[0], props[0].input);
console.log(sections[0]);
