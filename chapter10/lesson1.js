// @ts-check

// external npm package
import { parse } from "ini";

// importing a named export
// this is also called static import, vs dynamic
// import { dayName, dayNumber } from "./day_names.js";

// also import all named export
// d, refers to the module namespace object, and has all the name exports, and default export as d.default
import * as d from "./day_names.js";

// default import
// give it any name you want, this is a local name, to current module, it could be anything that we, export default something
import seasons from "./seasonname.js";

// rename named import
import { Fuck as f } from "./day_names.js";

// chapter 10 :: modules

// before es modules, we had (scripts)

// in module, top level bindings belong to that module, unless exported

const now = new Date();
console.log(d.dayName(0)); // Sunday
console.log(d.dayName(now.getDay())); // Monday
console.log(d.dayNumber("monday")); //1
console.log(d.dayNumber("friday")); // 5

console.log(f); // fuck
console.log(seasons);

//default export
console.log(d.default); // class Foo

// parse .ini format, into js object
const data = parse("x = 10\ny = 20");
console.log(data.x); //10
