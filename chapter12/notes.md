```js
// project :: programming language (Egg)

// parsing, syntax trees, recursive data structure, grammars, recursive descent parsing

/*
do(
   define(x, 10),

   if(>(x, 5),
      print("large"),
      print("small")
   )
)

let x = 10 => define(x, 10)

x > 5 => >(x, 5)

if (condition) {...} => if(condition, if..., else...)

console.log("large") => print("large")
*/

// a parser gets this: define(x, 10)
// needs to break this into a representation,
// so, we know for eg: define is a name or a function call or whatever

// that representation, is called :: abstract syntax tree (AST)

//# so we go like this =>

//1. source code => define(x, 10)

//2. parser

// 3. syntax tree
// some kinda of js objects

// 4. evaluator

// 5. execution
// define x with value 10 and actual js code

// programming language:: Egg

// understand the syntax of egg::

// everything in egg is an expression,

// expression can be::
// a value , eg: a number
// a word, an identifier or name
// an application, (a function like call)

// egg, supports number and string
// 10 , "hi"

// egg does not support escape sequences, in string

// for now, we just support int

// words or names
// it seems like that there are no reserved words

// application::
// an expression followed by parentheses, containing args

// print("hi")
// it seems like > , is also a name
// >(x, 5)

// applications can contain other applications
// add(10, multiply(2, 5))

// it has a do() construct
// it allows multiple expressions to be executed in a sequence
`
do(
   define(x, 10),
   print(x)
)
`;

//how to represent a value expression, in js?

`
source: 10

# js representation
# remember, everything is an expression
{
   type: "value", # type of expression
   value: 10
}

source: "hi"

{
   # type of expression
   type: "value",
   value: "hi"
}

# word expression

# pretty much any key_word

source: x

{
   type: "word",
   # stores the identifier
   name: "x"
}

# application expression

source: print("hi")

{
   // expression type of function
   type: "apply",
   // function name is expression type = word
   // or think of it as an expression we are applying
   operator: {
      type: "word",
      name: "print",
   },
   args: [
      {type: "value", value: "hi"}
   ]
}

#so, the idea is => application applies (expression), so one application can produce an expression, and gets applied again!!

# so, here first parenthesis applies, operator multiplier with 2 and the those it again with (1)
# eg: multiplier(2)(1)

`;

// understanding syntax tree:

//source: >(x, 5)

/*
# representation::

{
   type: "apply",
   operator: {
      type: "word",
      name: ">"
   },
   args: [
      {type: "word", name: "x"},
      {type: "value", value: 5},
   ]
}

# syntax tree => is a recursive data structure

# an application contains expressions, and expressions can contain applications.

*/
```

<!--

// egg. parser

// notes:
// our parser, parses maybe one expression at at time, and returns:
// 1. the expression successfully parsed
// 2. remaining source code, they have not parsed

// explain regular expressions:

// /^"([^"]*)"/

// /^/ => start of string, index[0]

// " => a literal double quote

// () => capture group, everything inside

// [^"] => any char that is not a double quote

// * => zero or more

// " => another literal quote

// ===================

// /^\d+\b/.

// ^ => start from index[0]

// \d => starts with a digit

// + => keep going with consecutive digits

// \b => after last digit, is a whitespace or end of line or something (word boundary)

// ===================

/^[^\s(),#"]+/

# [^] => negate the character class (the whole set)

# \s () , #  => exclude these characters

# + => get all the other chars

# basically, we grab everything else
Match one or more characters that aren't whitespace, parentheses, commas, #, or double quotes.

eg:

source:
define(x, 10)

we grab:

define
x

# now, 10 is already grabbed as value, in previous parsing calls

# also, operators like: > + :: are just ordinary words in Egg language

// ===================
// ===================
// ===================

// egg allows, whitespace between expressions.
//    define ( x, 10) <= this is ok!

// ===================
// scope




-->
