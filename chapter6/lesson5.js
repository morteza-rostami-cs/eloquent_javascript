// inheritance and instanceof

// linked list class
// List => is a node

class List {
  #length = 1; // per each node
  constructor(value, rest) {
    //  console.log("list");
    this.value = value;
    this.rest = rest;
  }

  // recursive length prop/func, to get the length of list
  get length() {
    // at end , you hit this.rest == null, return 1+0, and return 1 from each frame
    /*
    node 1: 1 + <= 2 ::=> 3
    node 2: 1 + <= 1
    node 3: 1 + <= 0
    */
    //  console.log(this.#length);
    //  console.log("-");
    return this.#length + (this.rest ? this.rest.length : 0);
  }

  static fromArray(array) {
    let result = null; // last node.rest = null

    // we loop from the end of array, and create nodes from the end of our list
    for (let i = array.length - 1; i >= 0; i--) {
      // our first node, is actually our last on the list
      // the first result = null (last node)
      //this() => binds to any child class of List that calls class.fromArray
      const node = new this(array[i], result);
      // keep track of our current node
      result = node;
    }

    // by the end, result is the head of our list
    return result;
  }

  // get iterator function
  [Symbol.iterator]() {
    return new ListIterator(this);
  }
}

// list iterator
class ListIterator {
  constructor(list) {
    this.list = list; // this the head,node
  }

  // iterator needs a next()
  next() {
    // if tail, return done
    if (this.list === null) return { done: true };

    // get the value of node
    const value = this.list.value;
    // set the current node
    this.list = this.list.rest;

    //  keep iterating
    return { value, done: false };
  }
}

// const l = List.fromArray([1, 2, 3]);
// console.log(l.length); // 3
// // last node
// console.log(l.rest.rest);

// inheritance
class LengthList extends List {
  #size;

  constructor(value, rest) {
    //  console.log("length list");
    // pass to parent
    // super , must be called before using this.
    super(value, rest);
    // get the length from parent
    //  each instance of LengthList created, caches a new length value here
    this.#size = super.length;
  }

  get size() {
    // return: cached value during LengthList (instance) construction
    return this.#size;
  }
}

// LengthList.List.fromArray (static)
// this. inside fromArray() is an instance of LengthList(), cause: this is the static class we call .fromArray on, here!!
// then: inside LengthList constructor, we call super() which calls List() constructor
// so, lengthList is an instance of LengthList
const lengthList = LengthList.fromArray([1, 2, 3]);
console.log(lengthList.constructor); //[class LengthList extends List]

console.log(Object.getPrototypeOf(lengthList)); // List
console.log(lengthList.size); //3

// console.log(Object.keys(lengthList));
console.log("size" in lengthList); //true
console.log("length" in lengthList); //true

// iterator should work for lengthList also, inheritance
for (let el of lengthList) {
  console.log(el);
}

// this is the length of class constructor parameters, (has nothing to do with what we do)
// console.log(LengthList.length); //2

{
  //instanceof operator
  //   check if an object is an instance of a constructor
  console.log(lengthList instanceof LengthList); // true
  // also, instance of its parent and so on
  console.log(lengthList instanceof List); // true

  console.log([1] instanceof Array); // true
  function foo() {}
  console.log(foo instanceof Function); // true
  // Function is also inheriting from Object
  console.log(foo instanceof Object); // true

  // primitives are not objects
  console.log(1 instanceof Object); // false
  console.log("" instanceof Object); // f
  console.log(true instanceof Object); // f
  console.log(null instanceof Object); // f
  console.log(undefined instanceof Object); // f

  // but there is, autoboxing => so, this is why we can do things like, "".length
  // When you access a property on a primitive, JS temporarily wraps it in a corresponding object (the "wrapper object"), reads the property, then discards the wrapper:

  // String("a") returns a wrapper object, around primitive "a"
  const str = new String("a");
  console.log(str === "a"); //false
  console.log(str instanceof Object); //true
  console.log(str instanceof String); // true

  `
   # instanceof , looks down the chain of prototypes
   instance
   ↓
   LengthList.prototype
   ↓
   List.prototype
   ↓
   Object.prototype
   ↓
   null

   `;
}
