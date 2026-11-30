// continue on object
{
  class Rabbit {
    constructor(type) {
      this.type = type;
    }

    speak(line) {
      console.log(`${this.type} rabbit says, '${line}'`);
    }

    // override toString
    toString() {
      return `${this.type} rabbit`;
    }
  }

  const redRabbit = new Rabbit("red");
  // when we are converting object to string => calls toString
  console.log(String(redRabbit));

  // the fact that String() , can take many values , is called polymorphism
  console.log(String([1, 2])); // 1, 2

  //An interface is the set of properties and operations that other code can expect to find.

  // also, polymorphism::
  // has something to do with method overriding, so, same name, toString() , but inside Array class , handles converting arrays and inside Rabbit class, helps converting rabbit
  // so, we end up passing different objects into the same method

  // also, something like this
  class Animal {
    makeSound() {
      //enforce, so all children , implement this
      throw new Error("subclass must implement makeSound()");
    }
  }

  class Dog extends Animal {
    makeSound() {
      return "woof!";
    }
  }

  class Cat extends Animal {
    makeSound() {
      return "meow!";
    }
  }

  // now, this function can take an animal, and call makeSound(), and get different counts, so, we can pass many types, which is polymorphism
  function makeAnimalSound(animal) {
    const sound = animal.makeSound();
    console.log(sound);
  }

  const dog = new Dog("doggy");
  const cat = new Cat("cat");
  makeAnimalSound(dog); //woof
  makeAnimalSound(cat); // meow
}

{
  // array like objects
  // with length, and , numbered elements, 0, 1, 2

  const arrObj = {
    // polymorphism!!
    // cause: we implement props that forEach() needs, it also works with this object, along normal array
    length: 2,
    0: "0",
    1: "1",
  };

  console.log(arrObj.length); //2
  console.log(arrObj[0]); //0

  console.log("==");
  // using forEach to loop over indexes
  Array.prototype.forEach.call(
    arrObj, //bind forEach this. to custom object
    (el) => console.log(el), // call, passes this into forEach
  ); // 0, 1
}

{
  // getter and setter

  class Temperature {
    #celsius = 0;
    constructor(celsius) {
      this.#celsius = celsius;
    }

    // getter prop
    get fahrenheit() {
      return this.#celsius * 1.8 + 32;
    }

    // setter
    set fahrenheit(value) {
      this.#celsius = (value - 32) / 1.8;
    }

    //convert from fahrenheit to celsius, and build a Temperature object
    static fromFahrenheit(value) {
      const cel = (value - 32) / 1.8;
      return new Temperature(cel);
    }
  }

  //   const temp = new Temperature();
  const temp = Temperature.fromFahrenheit(10);
  console.log(temp.fahrenheit); //10
  temp.fahrenheit = 12;
  console.log(temp.fahrenheit); //12
}

{
  // you could think of each symbol, as a unique value
  const system = Symbol("system");
  const system2 = Symbol("system");

  // "system" is a description name, and does not make the symbols equal
  console.log(system === system2); // false

  console.log(system.description); // system

  // computed property,
  // evaluate this symbol and use its value as the key for object
  // each call to Symbol(), creates a new symbol
  const length = Symbol("length");
  const user = {
    [length]: 1000,
  };

  console.log(user[length]); //1000
}

{
  // iterator vs iterable

  // an iterable
  // it provides the interface, to be iterated over
  // a value that provides a method keyed by, Symbol.iterator

  //   Symbol(Symbol.iterator)
  console.log(Symbol.iterator);
  // calling that method produces an iterator

  //  an iterator
  // is an object that tracks the progress of iteration
  // it provides a method, called:: next()
  // calling next() in a loop, generate a result object

  `
  Iterable
   call [Symbol.iterator]()

   Iterator
      call next() repeatedly
      result object
  `;

  function makeCounterIterator(limit) {
    let i = 0;
    // return an object (iterator) with next()
    return {
      next() {
        // if our limit has not reached,
        if (i < limit) {
          // each time next() is called, we check limit, and return current value, (and increment), with done flag
          // i++ , returns old value, then increments !!
          return { value: i++, done: false };
        }
        // we hit the limit, set done = true
        return { value: undefined, done: true };
      },
    };
  }

  // count to 3
  const iterator = makeCounterIterator(3);

  console.log(iterator.next()); // {value: 0, done: false}
  console.log(iterator.next());
  console.log(iterator.next());
  // iterator is exhausted
  console.log(iterator.next()); //{ value: undefined, done: true }

  // now, make it iterable for, for of loop
  // so, as you see this is is also polymorphism,
  // we implement a method [Symbol.iterator](), and for of , can use our iterator

  // this is iterable
  function makeCounter(limit) {
    let i = 0;

    // produces an iterator,
    // which is an object, with next()
    // and a [Symbol.iterator], that returns this. object (itself)

    // the same object is both, iterable and iterator
    return {
      // next, makes it iterator
      next() {
        if (i < limit) return { value: i++, done: false };
        return { value: undefined, done: true };
      },
      // this method, makes it iterable, by returning itself over and over, until exhausted
      [Symbol.iterator]() {
        return this; // return itself
      },
    };
  }

  // basically we call [Symbol.iterator]()
  // it returns another iterator object
  // we call iterator.next(), we go to next loop
  // and so on

  // iterable
  const iterable = makeCounter(3);

  // for of and spread operator, work with passing an iterable
  for (let n of iterable) {
    console.log(n); //0, 1, 2
  }
}

{
  // string iterator
  const strIt = "ok"[Symbol.iterator]();

  console.log(strIt); // Object [String Iterator] {}

  // now we have the string iterator.next()
  console.log(strIt.next()); // {value: "o", done: false}
}
