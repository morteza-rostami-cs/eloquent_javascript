// project:: a robot

// a mail delivery robot,
// moves around a small village
// picks up boxes and delivers them to other places on the map

// the village, has named places, eg: ali's house, post_office ...
// roads connect some of those places
// parcels/boxes are waiting at various places
// each parcel has a destination address
// a robot moves along the roads, picking up and delivering parcels

//robot's job is done => when there is no deliverable box left.

// what the village map looks like?
// which places are connected by roads?
// what is the state of the village now?
// where is the robot?
// which places have undelivered parcels

// 2. Meadowfield: The Robot’s World
// The village is called Meadowfield. It has 11 places connected by 14 roads.

// the village map is represented by => a Graph
// graph is a collection of, points/nodes
// connection between those nodes, called edges

// so, in village::
// a place is a node
// a road is an edge

// village's roads
const roads = [
  // road, can be traveled in any direction
  // alice's house => <= bob's house
  // eg path:: bob => town-hall => market => farm
  "Alice's House-Bob's House",
  "Alice's House-Cabin",
  "Alice's House-Post Office",
  "Bob's House-Town Hall",
  "Daria's House-Ernie's House",
  "Daria's House-Town Hall",
  "Ernie's House-Grete's House",
  "Grete's House-Farm",
  "Grete's House-Shop",
  "Marketplace-Farm",
  "Marketplace-Post Office",
  "Marketplace-Shop",
  "Marketplace-Town Hall",
  "Shop-Town Hall",
];

// we need a function to break above array of edges, into an object
/*
# something like this:
{
// two edges from ali's house, we can go to
"ali's house": [
   "market",
   "whore house"
]
}
*/

function buildGraph(edges) {
  // object with no prototype
  const graph = Object.create(null);

  // an inner function for handling adding an edge
  function addEdge(from, to) {
    // aNode goes to bNode and bNode goes to aNode (two direction)
    // we can use in => cause graph has not prototype
    if (!(from in graph)) {
      // init with an array and one element
      graph[from] = [to];
    } else {
      // now just push
      graph[from].push(to);
    }
  }

  for (let edge of edges) {
    const [from, to] = edge.split("-");

    // from => to ["ali's house", "farm"]
    // both nodes go to each other (bidirectional)
    addEdge(from, to);
    addEdge(to, from);
  }
  return graph;
}

// now, we have an object, with all the places and all the edges
const roadGraph = buildGraph(roads);
// console.log(JSON.stringify(roadGraph, null, 2));

// list of all places
const places = Object.keys(roadGraph);
// console.log(JSON.stringify(places, null, 2));

// robot's job

// console.log(Object.keys({ name: "ali" }));
// moving parcels, between places

// parcels are located at various places
// each parcel is addressed to be sent to some other place
// robot moves from place-a to place-b
// when it comes across parcels, it picks them up
// when it reaches their destinations, delivers the parcel

// at each node, the robot must decide, where to go next?

// the task ends => when all parcels are delivered!!

// program state::

// robot current position on map

// collection of undelivered parcels

//Parcel:
// current_place
// destination_address

`
{
   # robot current place
   place: "Post Office",
   parcels: [
      {
         place: "Post Office",
         address: "Alice's House"
      }
   ]
}
`;

// on state change, create a new object, (do not mutate the old state)
// const gameState = {
//   robotPlace: "",
//   parcels: [], //{place, address}
// };

function createParcel({ place, address }) {
  return Object.freeze({ place, address });
}

// village/game state
export class VillageState {
  constructor(robotPlace, parcels) {
    this.robotPlace = robotPlace;
    this.parcels = parcels;
  }

  // move robots between nodes
  // on change:: return a new state object
  move(
    destination, //  string
  ) {
    // check if our current place, has an edge to our destination, if not:: return the old state (unchanged)
    if (!roadGraph[this.robotPlace].includes(destination)) {
      return this; //current state object
    } else {
      //==========================================
      // found destination
      // go over parcels => and for any parcel in current robot position/node

      //if parcel.place === robotPlace
      // change, parcel.place = destination
      // meaning: eg: we moved any Farm.parcels to destination
      //also: return any parcel, that it's place is not equal it's address (not arrived)

      // any parcel that is in robotPlace, change .place to destination
      let parcels = this.parcels.map((parcel) => {
        //if it is not in robotPlace, just return unchanged
        if (parcel.place !== this.robotPlace) return parcel;

        // if the destination not the same as parcel.address
        // !! we could let the robot to move any parcel he sees, with himself => so he also gathers parcels => so, in a way he carries them, so does not have to revisit nodes to pick things up!!
        //again:: the robot is also gathers and carries parcels, with him, by visiting a location!!
        //   if (destination !== parcel.address) return parcel;

        // so, any parcel, robot visits => gets the same robot current position!!
        // (move parcel) parcel is in robot place => apply destination
        return createParcel({
          place: destination,
          address: parcel.address, // same address
        });
      });

      // (delivered) remove parcels that, have same place and address
      parcels = parcels.filter((parcel) => parcel.place !== parcel.address);

      //==========================================
      // return a new state object, with
      // robotPlace = destination
      // parcels = new parcels state
      return new VillageState(
        destination, // new robotPlace
        parcels, // edited parcels
      );
    }
  }

  // return a village state, with random parcels, positions
  static random(parcelCount = 5) {
    const parcels = [];
    // const robotPlace = places[3];
    const robotPlace = randomEl(places);

    // create x number of parcels, with random positions
    for (let i = 0; i < parcelCount; i++) {
      const address = randomEl(places);
      let place;

      // then, loop until we have a unique pair of, place and address
      do {
        place = randomEl(places);
        // if place and address are the same, run again

        // !!! we could also check to not spawn parcel, on init robot place!!!
      } while (place === address);

      // create a new parcel
      parcels.push(createParcel({ place, address }));
    }

    return new VillageState(robotPlace, parcels);
  }
}

// console.log(roadGraph);
// const parcels = [
//   {
//     place: places[0],
//     address: roadGraph[places[0]][0],
//   },
//   {
//     place: places[0],
//     address: roadGraph[places[0]][1],
//   },
// ];
// const state = new VillageState(places[0], parcels);

// returns a new state
// const state2 = state.move(places[1]);
// console.log(state2);

// next

// we need robot movements and navigation
// basically, how and where the robot goes?
// and how we will be sure to gather all the parcels?
// robot should look at the current village state, and make decision about where to go next?
// also, also, robot should pick a path and remember that, (memory)
// cause:: a destination can sometimes be about, passing through multiple nodes, and there might be different routes to the same destination

// we model our robot as a function
// takes:
// @state: village state
// @memory: what he remembered from previous turn
/*
# memory:: is a list of places robot have visited so far, since start
{
  direction: "Marketplace",
  memory: ["Town Hall", "Shop"]
}
*/
// function robot(state, memory) {
//   return {
//     direction: "", // where to go
//     memory: "", // what to remember for the next time
//   };
// }

// run robot
export function runRobot(
  state, // village new state
  robot, // robot path-finding
  memory, // init robot memory state
) {
  // loop as long as there is a parcel, in state
  // in each turn, robot finds next destination, gathers parcels, and moves to next node
  for (let turn = 0; ; turn++) {
    // console.log(turn);
    if (turn > 100) return;
    // check for any parcel left
    if (state.parcels.length === 0) {
      console.log("\n===========\n");
      console.log(`no parcel left, at turn ${turn} turns`);
      console.log("\n===========\n");

      // break;
      // return number of turn, per each stateVillage, that it took to deliver all parcels
      return turn;
    }

    // robot, always returns an action object
    //  {direction, memory}
    // memory, is new/updated history of robot actions, so, robot needs to get new memory in each turn
    //  (path finding logic happens here)
    const action = robot(state, memory);

    // move the robot and gather parcels
    state = state.move(action.direction);
    // update memory for the next turn/move
    memory = action.memory;

    console.log(`robot direction ${action.direction}`);
  }
}

// things that our robot should do
// - visit parcel's location to pick if up
// - visit parcel's address to deliver it
// - also, robot gathers and carry parcels, as it moves

// first robot algo:: walk randomly

// at any node/turn => pick a road/edge from the possible exits. at random
// eg: "ali": ["sara", "amir", "john"]
// pick one random and move
// so, our but is not aware of parcel.address or any specific path or destination,
// it just randomly walks, and cause: village is a map of connected nodes, eventually might visit all nodes, pick up parcel, and delivers them.

// a function for returning a random array element
function randomEl(array) {
  // Math.random => 0 to 1 (exclude 1)
  // 0.5 * 5 = 2.5 or 0.99999 * 5 = 4.9999999
  const size = array.length; // 0 to arr.length
  // length , is not included, cause:: 1 is excluded
  const choice = Math.floor(Math.random() * size);
  // 0 to arr.length - 1
  return array[choice];
}

// console.log(randomEl([1, 2, 3, 4]));

// first algo:: random bot

// state, memory
// this solution does not need, memory, so ignores that argument!! in js, we can pass extra arg, and not use it!
export function randomRobot(state) {
  // where can we go from robot place
  const neighbors = roadGraph[state.robotPlace];

  return {
    direction: randomEl(neighbors),
  };
}

// second solution:: mail track route
// basically: take a route that visits every node on the map, so robot has to just follow this path, to visit all nodes

// so, our robot can follow a cycle, and cycle finishes at the starting place, so, our bot can go in cycle, until there is no parcel left

// also, two full cycles , is enough to do the job
// in first cycle, visits every node, picks up every parcel
// in second cycle, delivers any remaining parcels, that he is carrying

const mailRoute = [
  "Alice's House",
  "Cabin",
  "Alice's House",
  "Bob's House",
  "Town Hall",
  "Daria's House",
  "Ernie's House",
  "Grete's House",
  "Shop",
  "Grete's House",
  "Farm",
  "Marketplace",
  "Post Office", // next:: is alice's house again
];

// second robot:: route follower
export function routeFollowingRobot(
  state,
  memory = [], //memory is the rest of the path, robot needs to walk, in each turn
) {
  // if, memory empty, set it to our mailRoute, which is a path that visits every single node
  // when memory is empty, set it to, mainRoute again,
  // this happens, in beginning of each cycle/round trip
  //remember:: we removing elements down in here, using slice()
  if (memory.length === 0) memory = mailRoute;

  // direction = first index
  // remove the first index from memory, for the next call, inside turn loop
  return {
    direction: memory[0],
    memory: memory.slice(1), // grab from index[1] forward
  };
}

// third solution:: path finding

// breadth first search algo
function findRoute(
  graph,
  from, //string
  to, // string
) {
  // graph = {"Cabin": ["place-a", "place-b"]}

  // if (from === to) return [];

  // .push, .shift
  const queue = [];
  // map, to store visited nodes, also, store parent
  const map = new Map();
  // null or found target
  let target = null;

  // process start node, set it as visited and store parent
  map.set(from, null); // start node parent is null

  // push start node to queue
  queue.push(from);

  // start pulling out of queue, until it is empty
  while (queue.length !== 0) {
    // pull out node and inspect neighbors (from front)
    const parent = queue.shift();

    // check for target
    if (parent === to) {
      // cause: parent might have the last node, but we have not found the target, so queue becomes empty and we fuck off!! this is why i use target, so it can be null, if we find nothing!!
      target = parent;
      break;
    }

    // process neighbors
    const neighbors = graph[parent];

    // process each node
    for (let node of neighbors) {
      // check if already visited, if so: skip
      if (map.has(node)) continue;

      // map each node
      // set as visited and store parent
      map.set(node, parent);

      // push unvisited nodes into the queue
      queue.push(node);
    }
  }

  // if target is null we have not found the place
  if (target === null) {
    console.log("no place found");
    // return target;
    return [];
  }

  // reconstruct the path from target
  function makeRoute(
    route = [],
    current = target, // current node, following parent
  ) {
    if (current === null) return route;

    route.push(current);
    current = map.get(current);
    return makeRoute(route, current);
  }
  // console.log(map);
  const route = makeRoute([], target);
  // console.log(route.reverse());

  // reverse the route, to go from start to end
  return route.reverse();
}

// post office to cabin
// console.log(places[3], places[2]);
// const route = findRoute(roadGraph, places[3], places[6]);
// console.log(route);

// book version of the breadth first search

// {at: alice house, route: [alice house]}
// now, this is a parent to eg, cabin
// so, when we are at cabin, we just add cabin, and return the route we came [alice house, cabin]

function findPath(graph, from, to) {
  // handle same from and to
  // if (from === to) return [];

  const work = [
    {
      at: from, // current parent
      route: [], // history of visited nodes for each route we take
    },
  ];

  // work: {at: post office, route: []}
  // work: {at: alice house, route: [alice house]}
  // after bob house
  // work: {at: bob house, route: [alice house, bob house]}
  for (let i = 0; i < work.length; i++) {
    // parent
    const { at, route } = work[i];

    // neighbors
    //                  post office
    for (let place of graph[at]) {
      // place: alice house
      // place: market place

      if (place == to) {
        // at cabin, parent is still: {at: alice house, route: [alice house]}
        // {at: cabin, route: [alice house, cabin]}
        // route =>comes from parent
        return route.concat(place);
      }

      // check if node visited?
      const visited = work.some((w) => w.at === place);

      if (!visited) {
        // {at: alice house, route: [alice house]}
        // parent is still post office, and route: [empty]
        // {at: market place, route: [market place]}
        work.push({
          at: place,
          // concat road to parent route, and create new entry for new node
          route: route.concat(place),
        });
      }
    }
  }
}

// const res = findPath(roadGraph, places[3], places[2]);
// console.log(res);

/*

function args: graph, from, to

graph = {"place1": [1, 2, 3]}

// push the first node, start node
// map start node
map.add(
from, 
null, // parent is null for first node
)
queue.push(from)

// null or target , if we find it
let target

while (queue.length !== 0) {

  // get from queue, and check neighbors
  parent = queue.shift() // front node
  neighbors_array = graph[parent]

  //check for target
  if (parent === to) {
    target = parent
    break
  }

  for (let node of neighbors) {
    // for each node, before pushing it to queue, do these things

    // if node exist in the map, skip the loop
    if (map.has(node)) continue

    // map each node
    // set as visited
    // store parent
    map.add(node, parent)

    // push to the queue
    queue.push(node)
  }
}

if target === null {
  // no target found
}

if target {
  // go over map and reconstruct the shortest path

  // map = {"place1": "it's parent"}

  const path = []// route from end to start 

  current = target
  while (current) {// as long as current not null
    current = map[current]  
  }

  // reverse path and we have the route
}

*/

// find the route to where the next parcel is, move there, pick it up
// once parcel is in our robot, find a route to its delivery address
// we need a path finding function, that finds the shortest path through the graph from node a to node b

// goal oriented robot

// now, robot can find path
// but, he still needs to make decision, on where to move?
// where is the parcel, move there to pick it up
// if you have it, where to deliver it

// solution
// look at the first undelivered parcel
// if parcel is not with robot, go to parcel node
// otherwise:: go to parcel's delivery address

// this is a robot(villageState, memory)
// memory = ["alice house", "cabin"]
// in each turn we cut one from front and pass it again into this function
export function goalOrientedRobot({ robotPlace, parcels }, memory) {
  // check if our memory has no node
  // empty at first
  // also, when we get to a destination, our memory/route is empty again, so, there is a parcel we define a new route
  // runs for defining one path at a time
  // if there are still steps to move , do not find a new route!!!
  if (memory.length === 0) {
    // robot grabs the first one, we do not compare parcels, to see, which one is closer and so on
    const parcel = parcels[0]; // get the first one

    // if robot is not in same node as parcel =>move to parcel.place
    if (parcel.place !== robotPlace) {
      memory = findRoute(roadGraph, robotPlace, parcel.place);
    } else {
      // robot has the parcel => move to parcel.address
      memory = findRoute(roadGraph, robotPlace, parcel.address);
    }
  }

  // in each turn, cut one place, move to it
  return {
    direction: memory[0],
    memory: memory.slice(1), // cut first element
  };
}

// for exercise::
// robot efficiency
export function chooserRobot({ robotPlace, parcels }, memory) {
  // find closet parcel
  // measures, distance from robot to parcel and from parcel to address
  function findClosest(place, parcels) {
    // {"4": { route: [route],}}
    const routes = Object.create(null);
    for (let parcel of parcels) {
      // from robot to parcel.place
      const robotToPlace = findRoute(roadGraph, place, parcel.place);
      // from parcel.place to parcel.address
      const placeToAddress = findRoute(roadGraph, parcel.place, parcel.address);

      // total distance, for picking and delivering
      const distance = robotToPlace.length + placeToAddress.length;
      // total travel entry
      routes[distance] = robotToPlace;
    }

    // smallest key
    const key = Object.keys(routes).reduce((a, b) => {
      return Math.min(Number(a), Number(b));
    });

    const closest = routes[key];
    // console.log(closest);
    return closest;
  }

  // make decision, if parcel is in robot place, move to parcel address, if no parcel in robot's place, return closest parcel position
  function robotHasParcel(place, parcels) {
    for (let parcel of parcels) {
      // robot has the parcel, so go to delivering address
      if (parcel.place === place) {
        return findRoute(roadGraph, place, parcel.address);
      }
    }
  }

  // console.log(parcels);
  // only make a new route, if route is empty
  if (memory.length === 0) {
    memory = robotHasParcel(robotPlace, parcels);

    if (!memory) {
      memory = findClosest(robotPlace, parcels);
    }
  }

  // console.log(robotPlace);
  return {
    direction: memory[0],
    memory: memory.slice(1),
  };
}

function main() {
  const state = VillageState.random();
  // run robot, with random robot
  // we skip, memory
  // runRobot(state, randomRobot);
  // runRobot(
  //   state, //village state
  //   routeFollowingRobot, // robot func
  //   [], // init memory
  // );

  runRobot(state, goalOrientedRobot, []);
}

// main();

// console.log(randomRobot(state));

// ========================================
// ========================================
// ========================================
// ========================================

/*
breadth first search, for a graph

A: [B, E]

B: [C, E, A]

E: [F, A, B]

C: [D, B, F]

F: [D, E, C]

D: [C, F]

// the idea is that we want to search in layers
// and our layers are based on distance

start point = A

nodes with 1 edge distance are: B, E
  - we search these firs

nodes with 2 edge distance from A are: C, F
  - we search these next

nodes with 3 edge distance from A are: D
  - search that at the end

// we use queue (first in, first out)

mark A as visited!
push A first

queue = A
then pull and inspect it's neighbors: B, E

queue = B, E 

then pull B , ... and so on

for each node:
  - only add to queue if is not visited
  - mark as visited
  - save its parent node
  - add to queue
  - pull out from front of queue and inspect neighbors

# parent:: is the node that gave use node x

we repeat this, until:
  - we find the target
  - queue becomes empty, meaning: there is no path from A to D

# once, we find D => trace back to starting point, using parents, to get the shortest path

A <= B <= C <= D

#=============

now, we need a queue => for navigating nodes in (layers, based on distance)

# queue helps us to go based on distance, and layer by layer
# also, to reach our target

// but also, we need to reconstruct, the shortest path
// the way we do that, since we visit each node only once, first time we see it we record node parent

// we do that inside a map

nodes = {
  A: null, // start node parent is null
  // we get B from A
  B: A,
}

# the reason: that [[__ breadth first search __]], gives us the shortest pass => is that we are searching in layers, (layer distance 1), (layer distance 2) and ...

so, if we find the target in layer 2 for example, we know that this is the shortest possible route!! because:: we already have searched the layer 1 distance => and it was not there!!

# even if there are several routes in layer 2 => we return the first one we find => which is still one of the shortest routes!!

*/

// ========================================
function foo() {
  // freeze is shallow => so it does not cover, nested object
  // const obj = Object.freeze({ name: "ali", age: 20 });

  // obj.name = "sara";

  // console.log("\n", obj);

  // const arr = ["ali", "sara", "john"];
  // const name = "ali";
  // console.log(arr == name); //false

  // let routes = [];
  // for (let place of roadGraph["Farm"]) {
  //   console.log(place);
  //   routes = routes.concat(place);
  // }

  // // console.log([1, 2].concat(3, 4));
  // console.log(routes);

  const arr = [1, 2, 3, 99];
  const g = arr.reduce((a, b) => (a < b ? b : a));
  console.log(g);
}

// foo();
