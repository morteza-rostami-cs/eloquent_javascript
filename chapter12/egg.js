// @ts-check

import { parse } from "./parser.js";
import { evaluate } from "./evaluator.js";
import { globalScope } from "./env.js";

// 10
// const res = evaluate(
//   parse("define(x, 10)"),
//   {}, // global scope
// );

// 2
// const res = evaluate(parse(`if("", 2, 3)`), {});

// const res = evaluate(parse("+(10, 20)"), {});

// console.log(res);

let source = parse(`if(true, false, true)`);
console.log(evaluate(source, globalScope)); // false

source = parse(`+(10, 20)`);
console.log(evaluate(source, globalScope)); // 30

source = parse(`>(10, 5)`);
console.log(evaluate(source, globalScope)); // true

source = parse(`==(1, 1)`);
const val = evaluate(source, globalScope); // true
console.log("==");
// egg print statement
evaluate(parse(`print(${val})`), globalScope);
