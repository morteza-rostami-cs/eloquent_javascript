import {
  runRobot,
  randomRobot,
  routeFollowingRobot,
  goalOrientedRobot,
  VillageState,
  chooserRobot,
} from "./project_robot.js";

// chapter 7:: robot project exercises

// ========================================
// measuring a robot

// write a function
// called compareRobots
// generate 100 village state, (task) and run each robot on it,
// and record the number of turns for each (task),
// then take the average and compare

// function takes, two robots as args
// have same but separate starting memory for both robots
// generate a random array of parcels for both robots
// give the same array to both robots
// run each robot until both delivered all parcels

// basically: we run 2 robots on the same 100 villageState s,
// and take the average number of turns for each robot

// after both robots are done => calc the average for each, output both averages

// both robots, must start with same villageState
// both, should receive the same parcels
// each robot needs a separate start memory, empty array
// both robot should finish, before we calc the average!

function compareRobots(aRobot, bRobot) {
  const MaxTasks = 100;
  // record robot turns
  const aRobotTurns = [];
  const bRobotTurns = [];

  // tasks
  const tasks = [];

  // generate 100 village state
  for (let i = 0; i < MaxTasks; i++) {
    const state = VillageState.random();
    tasks.push(state);
  }
  //   console.log(tasks.splice(0, 2));

  // run robot one, and save the turn per task or village state
  for (let task of tasks) {
    // so, now each loop passes a new memory into runRobot
    const aTurn = runRobot(task, aRobot, []);

    aRobotTurns.push(aTurn);

    const bTurn = runRobot(task, bRobot, []);

    bRobotTurns.push(bTurn);
  }

  //   console.log(aRobotTurns, bRobotTurns);
  // calc the average
  const a = calcAverage(aRobotTurns, MaxTasks);
  const b = calcAverage(bRobotTurns, MaxTasks);
  const stats = {
    a,
    b,
    winner: a < b ? "first_robot" : "second_robot",
  };
  return stats;
}

function calcAverage(turns, total) {
  const sum = turns.reduce((a, b) => a + b, 0);
  return sum / total;
}

// const res = compareRobots(routeFollowingRobot, goalOrientedRobot);

// console.log(res);

// ========================================
// robot efficiency

// const state = VillageState.random();
// const res = runRobot(state, chooserRobot, []);

// const res = compareRobots(goalOrientedRobot, chooserRobot);

// console.log(res);

// ========================================
// persistent group

// write a class called PGroup
// holds a collection of unique values
// it should support 3 operations,
// has(value)
// check whether value exists in the group
// add(value)
// add value and return a new PGroup
// delete(value)
// return a new PGroup without the value
// it has to be immutable, never change the current instance of class

// requirements:
// values can be of any types
// duplicate values are not allowed
// adding existing value , should not create a duplicate
// handle deleting none existent value
// constructor, should not be part of the public interface
// provide a static, PGroup.empty, return a empty instance

// support, number, boolean, string, undefined, null, flat objects
class PGroup {
  // singleton instance
  static #self = new PGroup();
  #values = [];

  get values() {
    return [...this.#values];
  }

  // value equality
  #isEqual(a, b) {
    // check if both are objects
    if (typeof a === "object" && typeof b === "object") {
      const sameLen = Object.keys(a).length === Object.keys(b).length;

      const res = Object.keys(a).every((key) => {
        // check if key exists, and if values are the same
        return Object.hasOwn(b, key) && a[key] === b[key];
      });
      return sameLen && res;
    }

    // not an object
    if (a === b) return true;
    return false;
  }

  #exists(value) {
    // check if flat object exists in our collection, same keys and values

    // number, string, boolean, undefined, null, flat objects
    for (let el of this.#values) {
      const found = this.#isEqual(el, value);

      // if true, we found something, so return
      if (found) return true;
    }
    return false; // nothing found
  }

  // check if collection has an item
  has(value) {
    return this.#exists(value);
  }

  // add value and return a new object
  // always return a PGroup object
  add(value) {
    // check for duplicate, return old object, (nothing changed)
    if (this.#exists(value)) return this;

    // we need old object + new value, then return a new object
    const group = new PGroup();
    // get old values
    group.#values.push(...this.#values);
    group.#values.push(value); // push new value
    return group; // return new object
  }

  //delete, remove value from the new object, maybe omit it
  delete(value) {
    // if it does not exist return false
    if (!this.#exists(value)) return this;

    const group = new PGroup();
    group.#values = this.#values.filter((el) => !this.#isEqual(el, value));

    // return the new object, with one less value
    return group;
  }

  static empty() {
    if (this.#self) return this.#self;
    this.#self = new PGroup();
    return this.#self;
  }
}

function test2() {
  const g = PGroup.empty();

  const g1 = g.add({ name: "ali" });
  console.log(g1.values);

  // duplicate
  const g2 = g1.add({ name: "ali" });
  console.log(g2.values);

  const g3 = g2.add({ name: "dick" });
  console.log(g3.values);

  const g4 = g3.add({ name: "dick" });
  console.log(g4.values);

  if (g3.has({ name: "dick" })) {
    console.log("dick exists");
  } else {
    console.log("dick no");
  }

  const g5 = g4.delete({ name: "dick" });
  console.log(g5.values);
}

test2();
function test1() {
  // create the first empty instance
  const g1 = PGroup.empty();

  console.log(g1.values); // empty

  const g2 = g1.add(1);
  console.log(g2.values);

  const g3 = g2.add(2);
  console.log(g3.values);

  let g4;
  if (g3.has(2)) {
    console.log("deleting value...");
    g4 = g3.delete(2);
  }

  console.log(g4.values);
}
// ========================================
// ========================================
