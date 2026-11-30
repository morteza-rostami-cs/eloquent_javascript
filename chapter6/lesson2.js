// continue on objects

// instance properties

class Particle {
  // instance prop
  speed = 0;
  y = 0;

  constructor(x, y) {
    // instance prop
    //  so we can define inside class body or just do it here inside constructor
    this.x = x;
    this.y = y;
  }

  //methods are placed on prototype
  foo() {
    console.log(`foo speed ${this.speed}`);
  }
}

const p1 = new Particle(2, 4);
console.log(p1.x, p1.speed, typeof Particle.speed); // 2, 0, undefined
console.log(p1.y); //4
p1.foo();

// class definition
class Car {}

// class expression
// basically:: an anonymous class, that we make one instance of it and move on
const animal = new (class {
  name = "bear";

  getName() {
    return "hi " + this.name;
  }
})();

console.log(animal); // {name:"bear"}
console.log(animal.getName()); // hi bear

// =========================
{
  class Rabbit {
    type = "rabbit";
    //  private instance variable
    #age = 1;

    constructor(type) {
      this.type = type;
    }

    //  private method
    #secret() {
      console.log("private secret method");
    }

    // public method
    info() {
      this.#secret();
      console.log(`rabbit age ${this.#age}`);
    }
  }

  const hotRabbit = new Rabbit("hot");
  console.log(hotRabbit.type);

  hotRabbit.info();

  // Error:: calling private method gives and actual method
  //   hotRabbit.#secret();
  //   hotRabbit.#age;

  // if, declare no constructor, js provide a default one
  class Car {
    name = "BMW";
  }

  const car = new Car();
  console.log(car.name); // BMW
}

{
  // overriding props that are on prototype
  `
   killerRabbit
     ↓ prototype
   Rabbit.prototype
      ↓ prototype
   Object.prototype
      ↓
   null
   # if js , can not find prop on killerRabbit , then looks all the way down the chain
   `;

  class Rabbit {
    constructor(type) {
      this.type;
    }
  }

  //set prop on prototype
  Rabbit.prototype.teeth = "small";

  const killerRabbit = new Rabbit("killer");
  // killerRabbit does not have, teeth, but it finds it on prototype
  console.log(killerRabbit.teeth); // small

  // we could override the prototype prop
  killerRabbit.teeth = "long, sharp, and bloody";

  // finds teeth on object, so does not go to parent
  console.log(killerRabbit.teeth); // long...

  // value on prototype is still the same
  console.log(Object.getPrototypeOf(killerRabbit).teeth); //small
}

{
  // override toString method

  // array and object have different prototypes, therefore different toString methods
  console.log(Array.prototype.toString == Object.prototype.toString); // false

  // this is example of overriding methods
  // Array.prototype => then => Object.prototype

  console.log([1, 2].toString()); // 1, 2
  console.log({ name: "ali" }.toString()); // [object, object]
}

{
  // in operator
  // look for a prop/key inside, object and its prototype chain!
  const games = {
    gta: 1000,
    tombRaider: 2000,
    dyingLight: 400,
  };

  console.log("gta" in games); //true
  // in, check for prototype chain, also
  console.log("toString" in games); // true

  // if we want a map, or object with fixed key:values

  // solution 1:: create an object with null prototype
  const ages = Object.create(null);
  ages.ali = 12;
  ages.sara = 14;
  console.log(Object.getPrototypeOf(ages)); // null

  if ("toString" in ages) {
    console.log("found tostring");
  } else {
    console.log("can not find to string");
  }

  const key1 = Symbol(1);
  const key2 = Symbol(2);
  console.log(typeof key1); //symbol

  // object keys can be string or symbol
  const u = {
    // symbol and computed prop name
    [key1]: 0,
    [key2]: 1,
  };

  console.log(u[key1], u[key2]); //0, 1

  // solution 2:: Map
  const items = new Map();
  items.set("shoe", 2);
  items.set("sward", 4);
  items.set("flower", 5);
  items.set("9ml bullet", 10);

  // get
  console.log(items.get("sward")); //4

  //check if the key exists
  console.log(items.has("shoe")); //true

  //check toString
  console.log(items.has("toString")); //false

  // map can use object as key,
  // map allows key of any type
  const user = { name: "ali" };

  const users = new Map();
  users.set(user, "this is a user object");
  console.log(users.get(user)); // this is a ....

  // now, if we really want to search object keys only, not prototype shit!!

  const colors = {
    red: "r",
    green: "g",
    blue: "b",
  };

  // keys only returns own object key
  if (Object.keys(colors).some((c) => c === "red")) {
    console.log("found 'red'");
  }

  // also, hashOwn()
  if (Object.hasOwn(colors, "blue")) {
    console.log("blue is here");
  } else if (Object.hasOwn(colors, "toString")) {
    console.log("fuck, toString"); //no
  }
}
