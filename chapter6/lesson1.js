// chapter 6:: the secret life of objects

// object and method
const whiteRabbit = {
  type: "white",
  speak(line) {
    console.log(`the ${this.type} rabbit says: ${line}`);
  },
};

whiteRabbit.speak("Fuck!");

// ===========
// function constructor
{
  function Rabbit(type) {
    // this is instance of object, created by new
    this.type = type;
  }

  // methods go on prototype, so all instances access to the same method
  Rabbit.prototype.speak = function (line) {
    // this, refer to surrounding object, i which it was called!
    // so, if whiteRabbit.speak() => this. refers to whiteRabbit
    // if blackRabbit.speak() => this. refers to blackRabbit
    console.log(`${this.type} rabbit says, ${line}`);
  };

  // create instance
  const whiteRabbit = new Rabbit("white");
  const blackRabbit = new Rabbit("black");

  whiteRabbit.speak("go to hell!");
  blackRabbit.speak("i want tits!");
}

// we can set the value of this explicitly:
const user = { username: "ali" };

function login(msg) {
  console.log(`${this.username} is logged in now. ${msg}`);
}

// call login and set this
login.call(
  user, // value of this.
  "fuck", // the rest, are regular args
);

// this inside normal function
function foo() {
  console.log(typeof this); // undefined
}
foo();
console.log(typeof this); // undefined

//arrow functions and this

{
  const player = {
    name: "hero",
    // arrow function does not bind to player, on:: player.attack()
    attack: () => {
      console.log(typeof this); //undefined
    },

    getName: function () {
      // arrow function, uses this. from it's surrounding function, which is a normal func with this binding to player object
      return () => console.log(this.name);
    },
  };

  player.attack(); // undefined
  player.getName()(); // hero

  //if a callback is is used inside a object.method, use arrow func, do not used normal function() as callback
  // but arrow function also:: does not bind this, if used as a direct method on object
  const finder = {
    value: 5,
    find(array) {
      // arrow function as callback
      // uses, this. from surrounding func, find()
      return array.some((v) => v === this.value);
    },
    search(array) {
      // normal func, as callback, needs to set its own this. binding, we have to set it to be a method of finder, to use finder.value
      return array.some(function (v) {
        console.log(typeof this); // undefined
        return v === this?.value;
      });
    },
  };

  console.log(finder.find([1, 2, 5])); // true
  console.log(finder.search([1, 2, 5])); // false
}

{
  // prototype
  //js objects have a chain of prototypes
  // so, we we do animal.attack(), first looks into animal, then its prototype, then proto.proto and so on, all the way up the chain. if nothing found => undefined

  const emp = {};

  console.log(emp.toString()); //object, object
  // so, all objects do have toString() , on their prototype
  console.log(Object.prototype.toString());

  // any object do inherit Object.prototype
  console.log(Object.getPrototypeOf(emp) === Object.prototype); // true

  // and this is the end of the chain
  console.log(Object.getPrototypeOf(Object.prototype)); //null

  // arrays and functions have specific prototypes
  console.log(Object.getPrototypeOf(Math.max) == Function.prototype); // true

  // function constructor
  const fn = new Function();
  console.log(fn); //[Function: anonymous]

  console.log(Object.getPrototypeOf([]) == Array.prototype); //true

  // array constructor
  const arr = new Array(1, 2, 3, 4);
  console.log(arr[0]); //1
}

{
  // create our own prototype for object
  const protoRabbit = {
    speak(line) {
      console.log(`the ${this.type} rabbit says '${line}'`);
    },
  };

  // create instances who use the same proto
  const blackRabbit = Object.create(protoRabbit);
  blackRabbit.type = "black";

  blackRabbit.speak("google search");
  //   whiteRabbit.speak("dick!");

  function makeRabbit(type) {
    // set prototype and methods
    const rabbit = Object.create(protoRabbit);
    //   set instance variables
    rabbit.type = type;
    return rabbit;
  }

  const blueRabbit = makeRabbit("blue");
  blueRabbit.speak("i am blue");
}

{
  // class syntax
  class Rabbit {
    constructor(type) {
      this.type = type;
    }

    speak(line) {
      console.log(`the ${this.type} rabbit says: '${line}'`);
    }
  }

  const redRabbit = new Rabbit("red");
  redRabbit.speak("i am red as fuck");

  //   when we use, new
  // a Rabbit.prototype created, with methods
  const proto = Object.getPrototypeOf(redRabbit);
  console.log(proto === Rabbit.prototype); //true
  console.log(Rabbit.prototype.speak); // [Function: speak]

  // Rabbit, is a function
  const r = Object.getPrototypeOf(Rabbit) == Function.prototype;
  console.log(r);
}
