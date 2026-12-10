// @ts-check
// project: programming language Egg

// helper

/**
 * remove whitespace from the beginning of strings (source code)
 * @param {string} str
 * @returns {string}
 */
function skipSpace(str) {
  // cap\S , matches any non-whitespace char
  const first = str.search(/\S/);

  //return on no , non-whitespace char, meaning, empty string!
  if (first === -1) return "";

  // get whatever that is after the first non-white space char, this way, we remove the whitespace at the beginning: " define(x, 10)"
  return str.slice(first);
}

// console.log(skipSpace("define(x, 10)"));
// console.log(skipSpace("   hello"));
// hello

// console.log(skipSpace("      123"));
// 123

// console.log(skipSpace("     "));
// ""

// main egg parser functions

// something like this, greet("hi"), should map to a js function value, greet = (...values)=>{}
/**@typedef {(...values: Value[]) => Value} Func */

/** egg has two values: string "hi" and int 23 , true or false
 * boolean false, is returned in some places for the lack of value
 * @typedef {string | number | boolean | Func | Function} Value */

/**
 * @typedef {Object} ValueExpression
 * @property {"value"} type
 * @property {Value} value
 */

// expression type
/**
 * @typedef {Object} WordExpression
 * @property {"word"} type
 * @property {string} name
 */

/**
 * @typedef {Object} ApplicationExpression
 * @property {"apply"} type
 * @property {WordExpression} operator - word expression
 * @property {Expression[]} args - word, value or application expression, depending on what we pass into func call
 */

/**
 * @typedef {ValueExpression | WordExpression | ApplicationExpression} Expression
 */

/**
 * recursive return value
 * @typedef {Object} RecursiveReturn
 * @property {Expression} expression
 * @property {string} rest - rest of source code
 */

/**
 * recognize 3 basic expression types: values(string, int), words, applications
 * @param {string} program - source code
 * @returns {RecursiveReturn}
 */
function parseExpression(program) {
  // remove white space from front,
  // eg:         define(x, 10)
  program = skipSpace(program);

  // string we found as match
  let match = null;
  // js object representing an expression
  /**@type {Expression | null} */
  let expression = null;

  // parse rules

  // parse string
  if ((match = /^"([^"]*)"/.exec(program))) {
    expression = {
      type: "value",
      value: match[1], // first capture group
    };
    //  parse number (int only)
  } else if ((match = /^\d+\b/.exec(program))) {
    expression = {
      type: "value",
      // convert "123" to number
      value: Number(match[0]), // get the whole find
    };
    //  parse a word: eg: define
  } else if ((match = /^[^\s(),#"]+/.exec(program))) {
    expression = {
      type: "word",
      name: match[0],
    };
  } else {
    // everything else is invalid syntax
    throw new SyntaxError("Unexpected syntax: " + program);
  }

  // pass the remaining source to, application/function call parser
  // eg: define(x, 5)
  // expression = define, and cut the rest (x, 5)
  // parseApply => checks for () after the expression, so, it is a function call
  return parseApply(expression, program.slice(match[0].length));
}

// parseExpression("");

/**
 * a function call, is always like this: define() or print()
 * @param {Expression} expression
 * @param {string} program - remaining source code
 * @returns {RecursiveReturn}
 */
function parseApply(expression, program) {
  // remove this=> " (x, 10)"
  program = skipSpace(program);

  // expression = define, program = (x, 10) , first program index has to be, (
  if (program[0] !== "(") {
    // return expression and the rest of source
    // if there is not function call() , something like: x
    // and in egg, function calls are nested, so, if you can not find the first one, there is nothing going on!!
    return {
      expression,
      rest: program,
    };
  }

  // we found (), lets process an application

  // remove the opening (
  // also, remove the space, after ( x, 10)
  program = skipSpace(program.slice(1));

  // expression = define => which at this point is the func name
  /**@type {ApplicationExpression} */
  const expr = {
    type: "apply",
    // @ts-ignore
    // at this point, if we have (), expression is a wordExpression
    operator: expression,
    args: [],
  };

  // parse the args: x, 10)
  // in each recursive frame, program source, gets sliced and processed and smaller, so we reach end of args )
  // we need the loop to finish one set of (x, 10) before we call parseApply again down there and process the next ()
  while (program[0] != ")") {
    // recursive call
    /**@type {RecursiveReturn} */
    const arg = parseExpression(program);

    //  push to application expression args
    expr.args.push(arg.expression);

    // get the rest of program, remove whitespace
    program = skipSpace(arg.rest);

    // remove , in => x, 10)
    if (program[0] === ",") {
      program = skipSpace(program.slice(1));
      // for the last char left
    } else if (program[0] !== ")") {
      // after each arg, we expect , or )
      throw new SyntaxError("Expected ',' or ')'");
    }
  }

  // we call parseApply again, cause: egg, supports chained applications, like this multiplier(2)(1)
  //program.slice(1), removes the last closing )
  // if there is no chained parenthesis (1) , recursive call returns
  return parseApply(expr, program.slice(1));
}

// const res = parseExpression("define(x, 10)");

// narrowing type
// if (res.expression.type === "apply") {
//   console.log(res.expression.args);
// }

/**
 * call parseExpression, and check all source is parsed and return the root expression
 * @param {string} program - source code
 * @returns {Expression}
 */
export function parse(program) {
  /**@type {RecursiveReturn} */
  const { expression, rest } = parseExpression(program);

  // check that we parsed everything
  if (skipSpace(rest).length > 0) {
    throw new SyntaxError("Unexpected text after program");
  }

  return expression;
}

// const res = parse("define(x, 19)");
// console.log(res);

// const res = parse(`
// do(
//   define(x, 10),
//   if(>(x, 5),
//     print("large"),
//     print("small")
//   )
// )
// `);

// console.log(JSON.stringify(res, null, 2));

// console.log(parse("x")); // word
// console.log(parse("22")); // int
// console.log(parse(`"fuck"`)); // string

// we have only a single value, or function, eg: define(x, 10)
// invalid syntax
// console.log(parse(`x, "g"`));

export {};
