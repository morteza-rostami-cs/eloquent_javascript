// @ts-check
// a module for converting day numbers and day names

// day names correspond to numbers , return for a day , by this function
// console.log(new Date().getDay());

// 0 :: sunday
// 1 :: monday
// 2 :: tuesday
// 3 :: wednesday

// private and internal
const names = [
  "Sunday", // 0
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/**
 * take day number and return day name
 * @param {number} number - number of day, returned by: .getDay()
 * @returns {string}
 */
export function dayName(number) {
  return names[number];
}

/**
 * take the day name and return the index number
 * @param {string} name
 * @returns {number}
 */
export function dayNumber(name) {
  name = name.replace(/^\w/, (c) => c.toUpperCase());
  return names.indexOf(name);
}

// export
// can come before a definition of:
// function, class, binding

// named export
// export something

// default export
// const foo = () => {}
// export default foo

// in browser, treat module identifiers as => web addresses
// in node js, resolves local module paths to files

// when a module is loaded => dependency chain is also loaded

// browser, runs module with <script type="module"

export const Fuck = "fuck";

export default class Foo {}
