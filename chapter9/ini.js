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
// /**@type {string[]} */
// const lines = text.split(/\r?\n/);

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
 * parse .ini file text into js object (my solution)
 * @param {string} text - ini file text
 * @returns {Record<string, any>}
 */
function parseINI(text) {
  /**@type {string[]} */
  const lines = text.split(/\r?\n/);

  // ini to js object result
  /**@type {Record<string, any>}*/
  const result = {};
  // also, keep each section object here
  // a section in ini looks like this:
  // [section]
  // name=value
  // name=value

  /**@type {string | null} */
  let section = null;

  for (let line of lines) {
    let match = null;

    // skip the blank lines and comments
    if ((match = line.match(/^\s*(;|$)/))) {
      console.log("blank or comment");
      continue; // skip those
    }

    // check for a property line
    if ((match = line.match(/^(\w+)=(.*)$/))) {
      // console.log(match);

      /**@type {string} */
      const name = match[1];
      /**@type {string} */
      const value = match[2];

      // for top file global key=name s => section is empty
      // we assume, that in .ini files, global name=value s, come on top of the file, before we have any section
      if (section === null) {
        // push directly to result
        result[name] = value;
      } else {
        // we to have a new section => push to section object
        result[section][name] = value;
      }
    } else if ((match = line.match(/^\[(.*)\]$/))) {
      // assume, we have unique sections
      // current section changes, as we find new section lines
      section = match[1]; // found a section
      result[section] = {};
    }
  }

  return result;
}

// parseINI(text);

/**
 * (book's solution)
 * @param {string} text - ini file text
 * @returns {Record<string, any>}
 */
function parseIni(text) {
  /**@type {string[]} */
  const lines = text.split(/\r?\n/);

  /**@type {Record<string, any>} */
  const result = {};
  // at first, for global name=value s => section points to same result object
  let section = result;

  for (let line of lines) {
    let match;
    if ((match = line.match(/^\s*(;|$)/))) {
      console.log("skip empty lines and comments");
      continue;
    }

    //  Trick :: section, at first is an reference to result => then when we find a new section in .ini, => section_variable => points to a new object, and result[key] also points to that object
    // so, at first we push directly into result, after finding a section, we push to result[section] = {}
    if ((match = line.match(/^(\w+)=(.*)$/))) {
      // section =>points to=>result (same object)
      // and at first, we have to section yet, so push to result
      section[match[1]] = match[2];
    } else if ((match = line.match(/^\[(.*)\]$/))) {
      //found a section
      // idea is, that we set the same object {} to both, section and result[key]
      // and from this point, above if clause, pushes into section and result[key] => same reference to the same object
      section = result[match[1]] = {};
    }
  }
  return result;
}

// const res = parseIni(text);
// console.log(res);

// =================== this is just for practice
function foo() {
  function goo() {
    return true;
  }

  let fuck = false;

  // assigning inside if statement
  if ((fuck = goo())) {
    console.log(fuck);
  }
}

// foo();
