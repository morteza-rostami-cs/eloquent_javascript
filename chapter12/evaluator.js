// @ts-check

import { parse } from "./parser.js";

/**@typedef {import("./parser.js").Expression} Expression */
/**@typedef {import("./parser.js").Value} Value */

//build an evaluator for our language Egg

/**
 * @typedef {Object} SpecialForms
 * @property {(args: Expression[], scope: Scope)=> Value} if
 * @property {(args: Expression[], scope: Scope)=> Value} while
 * @property {(args: Expression[], scope: Scope)=> Value} do
 * @property {(args: Expression[], scope: Scope)=>Value} define
 * @property {(args: Expression[], scope: Scope)=>Value} fun
 */

/**
 * @typedef {Record<string, Value>} Scope
 */

// egg's special syntax handler
/**@type {SpecialForms} */
const specialForms = Object.create(null);

/**@typedef {"if" | "while" | "do" | "define" | "fun"} Special */
/**
 * name is special? for type narrowing
 * @param {string} value
 * @returns {value is Special} - type predicate, if isSpecial() returns true, treat the value as specialForms
 */
function isSpecial(value) {
  return (
    value === "if" ||
    value === "do" ||
    value === "while" ||
    value === "define" ||
    value === "fun"
  );
}

// if(), is an application expression
// we might not want to evaluate the third arg, at all!!! that is why, we have special form!!
// if(condition, onSuccess, onFailed)
specialForms.if = function (args, scope) {
  if (args.length !== 3) {
    throw new SyntaxError("wrong number of args to if");

    // evaluation the condition expression
    //in egg, only false, is falsy, not 0 and "" and so on!!
    // with strict === equality => "" !== false
  } else if (evaluate(args[0], scope) !== false) {
    // if condition true, evaluate first one
    return evaluate(args[1], scope);
  } else {
    // if condition fail , evaluate the second one
    return evaluate(args[2], scope);
  }
};

// while(condition, thing_to_run)
/*
  eg: 
  while(<(count, 5), define(count, +(count, 1)))
  */
specialForms.while = function (args, scope) {
  if (args.length !== 2) {
    throw new SyntaxError("wrong number of args to while");
  }

  //in each loop evaluate the condition_expression, if true:: evaluate the other expression
  while (evaluate(args[0], scope) !== false) {
    evaluate(args[1], scope);
  }
  // returns false, when done! egg, does not have null or undefined
  return false;
};

// do(define(x, 10), print(x), print(20))
// do, runs multiple expressions in a row, and its final result, is the result of last expression
// eg: do(define(x, 10), +(x, 5)) => output: 15
// so: the whole sequence becomes, one expression, evaluates to one value
specialForms.do = function (args, scope) {
  // we return the value of last expression
  /**@type {Value} */
  let value = false; //false for lack of value

  for (let arg of args) {
    value = evaluate(arg, scope);
  }

  return value;
};

// define a binding/variable => map a name :: value
// define(x, 10)
specialForms.define = function (args, scope) {
  // check if we have 2 args
  // and first one is a wordExpression
  if (args.length !== 2 || args[0].type !== "word") {
    throw new SyntaxError("incorrect use of define");
  }

  // get the value of valueExpr, something like this: {type: "value", value:"10"}
  // we return value = 10
  // now, args[1], can also be an applicationExpr, define(x, +(10, 20))
  let value = evaluate(args[1], scope);

  // this is where we set bindings/variables in scope. scope={x: 10}
  scope[args[0].name] = value;

  // define() is an expression, and every egg's expression, must produce some result
  // so, value <= define()
  return value;
};

/**
 * function expression
 * @param {Expression[]} args
 * @param {Scope} scope
 */
specialForms.fun = function (args, scope) {
  // fun(a, b, +(a, b))
  // check if has any args at all
  if (!args.length) {
    throw new SyntaxError("Functions need a body");
  }

  // get body arg
  /**@type {Expression} */
  const body = args[args.length - 1];

  // get parameters names: ["a", "b"]
  /**@type {string[]} */
  const params = args.slice(0, args.length - 1).map((expr) => {
    // check, parameters must be wordExpression
    if (expr.type !== "word") {
      throw new SyntaxError("Parameter names must be words");
    }

    return expr.name;
  });

  //return a js function, this is what we call later
  return function (...args) {
    //same number of args and parameters
    if (args.length !== params.length) {
      throw new TypeError("Wrong number of arguments");
    }

    // local function scope, any binding inside body, will be part of this local scope, and not accessible to other scopes
    const localScope = Object.create(scope);

    // then push function arguments into localScope
    for (let i = 0; i < args.length; i++) {
      // eg: a = 1
      localScope[params[i]] = args[i];
    }

    // now we evaluate the function body, Expression, with localScope
    return evaluate(body, localScope);
  };
};

// we call evaluate on expressions, eg: define(x, 10),?????
// do, we have one global scope, or locals ???
/**
 * evaluate expressions, get the Value
 * @param {Expression} expr - syntax tree node
 * @param {Record<string, any>} scope - an object containing current available bindings
 * @returns {Value} - string, number, function
 */
export function evaluate(expr, scope) {
  // handle valueExpression: {type: "value", value: "f"}
  if (expr.type === "value") return expr.value;
  // handle wordExpression {type: "word", name: "x"}
  else if (expr.type === "word") {
    // check for the name in current scope
    if (expr.name in scope) {
      // return it's value from the scope
      // value of wordExpression or binding is inside scope, eg: {x: 10}, value of valueExpression is on it: {type: "value", value: "10"}
      return scope[expr.name];
    } else {
      throw new ReferenceError(`undefined binding: ${expr.name}`);
    }
    //  continue by handling applicationExpression
  } else if (expr.type === "apply") {
    // operator: wordExpr={type:"word", name:"define"}
    // args: Expression[]
    const { operator, args } = expr;

    //  check if operator is a wordExpr and specialForm of application
    if (operator.type === "word" && operator.name in specialForms) {
      // handling special forms, eg: do, if, while

      // operator.name = if or define
      const n = operator.name;
      // just doing some narrowing, for type checker
      if (isSpecial(n)) {
        return specialForms[n](args, scope);
      }
    } else {
      // not a special func, eg: great("HI")
      // here, we assume operator maps to a function value, inside scope
      /**@type {Value}  */
      const func = evaluate(operator, scope);

      // value has to be a function, eg: define: ()=>{}
      if (typeof func === "function") {
        // call the actual js function, evaluate all arguments and pass to js function
        // array of args: [10, 3]
        // the function, also, always evaluate to some Value
        return func(...args.map((arg) => evaluate(arg, scope)));
      } else {
        // anything else is invalid
        // cause: greet => has to => map to a function
        throw new TypeError("applying a none function");
      }
    }
  }

  // any other expression type is unknown
  // if evaluate() throws , does not have to return a final value
  throw new SyntaxError("unknown expression type");
}
