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

const res = compareRobots(goalOrientedRobot, chooserRobot);

console.log(res);

// ========================================
// persistent group

// ========================================
// ========================================
