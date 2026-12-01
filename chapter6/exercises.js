//chapter 6 exercises

// a vector type

// write a class, called Vec
// that represent a 2d vector
// a point or direction, described by two values, x, y
// x => horizontal component
// y => vertical component

// set, x,y through the constructor
// vector subtraction and addition
// plus(vector), and minus(vector)
// both take a vector, and return a new vector
// methods do not modify the original vectors

// length getter
// a prop, that returns the distance of the current vector from the origin (0, 0)

/*

# some explanations about the 2d vectors??? 

# what is a 2d vector?

   - is a quantity that has:
      - direction
      - and magnitude or length

   - represents both a point in 2d space and a direction

->
v = (x, y)

x component:
   - how far it goes to x-axis, + or -

y component:
   - how far it goes to y-axis, + or -

# vector can be placed at any place in a 2d plane.
   - so, it can be a (position vector), starting at origin (0,0)
   - or, same vector, could be lifted and placed, at any other position
   
# position vector:
   - vector starting/positioned at origin (0,0)

# unit vector:
   - is a vector of length 1 (normalized)

# normalized unit vector
   any vector / it's magnitude

   unit_vector = x/m , y/m

# also, length/magnitude of the vector, is defined by pythagorean formula

   magnitude^2 = x^2 + y^2 
   or
   magnitude = sqrt(x^2 + y^2)

   opposite = y
   adjacent = x

#========

# distance or magnitude of a vector => is the pythagorean t

# but, the same length vector can be positioned at any start and end point in 2d space.

# we can also move it in, to start at (0, 0) and no matter where it is => gives us the same right triangle. => therefore:: the same magnitude

# if you move the same vector to origin, length is distance from origin to end point!!

#============

# vector addition:

# gives you the direct path

v = (1, 1)
b = (4, 2)

v + b = x

x = (4 + 1), (2 + 1) = (5, 3)

# put, b tail on the head of v
# you can go through v and then follow b , to get to point x

# or you could add them and get a direct path from origin to x
# result of addition, is the direct path from origin.
   - instead of going through v and then b

#============
# vector subtraction:

# gives us the direct distance from, (from, target)

# geometrically: 
   vector v - b 

   is the vector pointing from head of v to head of b(target)
   basically: distance_vector between v to b 

v = (1, 1)
b = (4, 2)
                  target comes first
distance_vector = 4 - 1, 2 -1 = (3, 1)

(3, 1) is the distance between two points, from: v to b
   - go +3 right
   - go +1 up

#==============
so, practically: to move from a to b (both are vectors) 

- subtract, b - a => to get the distance vector
- normalize it => to get direction_vector
- then add direction_v to current position, to move from a to b


so,
   subtraction gives distance
   addition moves

# addition also, adds the power of vector b to a 
*/

class Vec {
  x = 0;
  y = 0;

  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  // vector addition
  plus(vec) {
    // this gives straight path, from origin
    return new Vec(vec.x + this.x, vec.y + this.y);
  }

  // vector subtraction
  // this is the target
  minus(vec) {
    // target is vec
    const x = this.x - vec.x;
    const y = this.y - vec.y;
    //  this gives you direction_vector ,if we normalize it
    return new Vec(x, y); // distance vector
  }

  // length:: our vector distance from the origin
  get length() {
    // this is a magnitude calculation
    const squareDistance = this.x ** 2 + this.y ** 2;
    const distance = Math.sqrt(squareDistance);
    return distance;
  }
}

// console.log(new Vec(3, 4));

const a = new Vec(3, 4);
const b = new Vec(2, 1);
// a + b
console.log(a.plus(b));

const c = new Vec(2, 1);
const d = new Vec(3, 4);
// from c to d => (d is the target) => d - c
console.log(d.minus(c));

console.log(c, d);

console.log(new Vec(3, 4).length);
console.log(new Vec(0, 5).length);
console.log(new Vec(0, 0).length);

//===========================
// Group

// write a class called, Group
// similar to js Set()
// Group , holds values, a value can be added only once, so:: no duplicate
// our class, must support::
// constructor, creates empty Group
// add(value)
// adding an existing value, should not create a duplicate
// delete(value)
// remove if value exists
// if does not exists, do nothing

// has(value)
//if value exists, return true
// else, return false

// a method Group.from(iterable)
// takes an iterable,
// returns a new Group , with all the values
// no duplicates

class Group {
  #values = [];

  get values() {
    //  const jsonArr = JSON.stringify(this.#values);
    // ok, we copied it, this is just for test!
    //  so, no one can change the underlying array
    //  return JSON.parse(jsonArr);
    return [...this.#values]; // shallow copy for now
  }

  // check if value exists in array
  #exists(value) {
    return this.#values.some((el) => el === value);
  }

  // add elements, reject duplicates
  add(value) {
    if (this.#exists(value)) return false;
    this.#values.push(value);

    return true; // success adding
  }

  delete(value) {
    if (!this.#exists(value)) return false;

    // find the index
    const index = this.#values.indexOf(value);
    if (index === -1) return false;
    // remove 1 index
    this.#values.splice(index, 1);
    return true; // success removing
  }

  has(value) {
    return this.#exists(value);
  }

  static from(iterable) {
    const group = new this(); //  empty group

    for (let el of iterable) {
      group.add(el);
    }
    return group;
  }

  // return an iterator
  [Symbol.iterator]() {
    return new GroupIterator(this.values);
  }
}

const emp = new Group();
console.log(emp.has(1)); //false
console.log(emp.has("d")); //false

emp.add("ali");
emp.add("sara");
emp.add("ali"); // adding duplicate
console.log(emp.values); // ['ali', 'sara']
console.log(emp.has("ali")); //true

const mGroup = Group.from([10, 20, 30]);

console.log("=");
mGroup.delete(20);
console.log(mGroup.has(20)); //false
console.log(mGroup.has(10)); // true
console.log(mGroup.delete(99)); //false

const g = Group.from([]);
console.log(g.values); //[]

// const group = new Group();
const group = Group.from([1, 2, 3, 4]);

console.log(group.values);

//===========================

// iterable groups

// hat means:
// 1. A Group instance must have a [Symbol.iterator] method.
// 2. Calling that method must return an iterator object.
// 3. The iterator must have a next() method.
// 4. Each call to next() must return an object containing:
//    - value: the next group member.
//    - done: whether iteration has finished.

class GroupIterator {
  constructor(iterable) {
    this.iterable = iterable; // it is an array now
    this.index = 0; // each next() call, increments this
  }

  next() {
    // empty array
    if (this.iterable.length === 0) return { done: true };

    // if at the end of array
    if (this.index >= this.iterable.length) return { done: true };

    const value = this.iterable[this.index];
    const it = { value, done: false };
    this.index++; // next index
    return it;
  }
}

const ga = Group.from([1, 2, 3, 4]);

// for (let el of ga) {
//   console.log(el);
// }

const it = ga[Symbol.iterator]();
console.log(it.next());

const empty = new Group();
console.log([...empty]); // []

const oneMember = Group.from([1]);
console.log([...oneMember]); // [1]

//===========================
//===========================
//===========================
//===========================

const fa = () => {
  const arr = [1, 2, 3, 4];

  console.log(arr.indexOf(2));
};

// fa();

const fn = () => {
  // on js Set()
  // a collection of unique values, so duplicates are removed auto

  const set = new Set(); //empty set

  //   console.log(set);

  const values = new Set([1, 2, 3, 3]);
  console.log(values); //Set(3) { 1, 2, 3 }

  // add items, to the end
  values.add(99);

  // check if it has a value
  // constant time
  console.log(values.has(99)); //true

  // false, if there is nothing to remove
  console.log(values.delete(2)); // true

  console.log(values.size); //3

  values.clear(); // remove everything

  console.log(values);
};
