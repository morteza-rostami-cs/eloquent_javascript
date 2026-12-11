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

// let source = parse(`if(true, false, true)`);
// console.log(evaluate(source, globalScope)); // false

// source = parse(`+(10, 20)`);
// console.log(evaluate(source, globalScope)); // 30

// source = parse(`>(10, 5)`);
// console.log(evaluate(source, globalScope)); // true

// source = parse(`==(1, 1)`);
// const val = evaluate(source, globalScope); // true
// console.log("==");
// // egg print statement
// evaluate(parse(`print(${val})`), globalScope);

/**
 * run egg programs
 * @param {string} source
 * @returns {import("./parser.js").Value}
 */
function run(source) {
  // localScope inherits from globalScope
  // each call to run(), gets it's own local scope
  const localScope = Object.create(globalScope);
  return evaluate(parse(source), localScope);
}

const res = run(`define(x, 10)`);
console.log(res); //10

// \[
// 1+2+3+\cdots+10=55
// \]

run(`
   do(
      define(total, 0),
      define(count, 1),

      while(<(count, 11),
         do(
            define(total, +(total, count)),
            define(count, +(count, 1))
         )
      ),
      print(total)
   )
`); // 55

// function call
run(`
do(
  define(plusOne, fun(a, +(a, 1))),
  print(plusOne(10))
)   
`);

run(`
   do(
   define(pow, fun(base, exp,
      if(
         ==(exp, 0),
         1,
         *(base, pow(base, -(exp, 1)))
      )
   )),
   print(pow(2, 10))
   )
`);
