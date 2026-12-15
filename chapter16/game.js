// @ts-check
// chapter 16 :: project - a platform game

import { overlap } from "./collision.js";
import {
  Elements,
  Status,
  wobbleDist,
  wobbleSpeed,
  playerXSpeed,
  gravity,
  jumpSpeed,
} from "./config.js";

import { keys } from "./input.js";

/**@typedef {import("./config").StatusValue} StatusValue */
/**@typedef {import("./config").TElements} TElements */
/**@typedef {import("./input.js").Keys} Keys */

// console.log("game");

// initial level state
export const levelConfig = `
......................
..#................#..
..#..............=.#..
..#.........o.o....#..
..#.@......#####...#..
..#####............#..
......#++++++++++++#..
......##############..
......................
`;

export const level2Config = `
..................................
..#..........................#....
..#........o..............o...#...
..#.....######......o...####..#...
..#.@........#...#####........#...
..#####......#...........|....#...
......#..o...#..o.....####....#...
......####...####..............#..
......#...........++++.........#..
......#..o....#######....o.....#..
......#..................###...#..
......##########################..
..................................
`;

// game coordinates:
// 1 cell = 1 game unit

// grid coordinates => (3, 2)

// game coordinates (game unit) => (3.5, 2.7)

// screen coordinates => (70px, 54px)

// so if:: 1 game unit = 20px
// screenX = gameX * cellWidth
// screenY = gameY * cellHeight

// pos.x * cellSize
// pos.y * cellSize

// for, actor.size => we also use, a vector width,height

class Vector {
  /**
   * a 2d vector class
   * @param {number} x - x component of vector
   * @param {number} y
   */
  constructor(x, y) {
    // these are grid positions, not screen
    this.x = x;
    this.y = y;
  }

  /**
   * vector addition, tail to head, shortcut, add to move
   * @param {Vector} other
   * @returns {Vector} - movement vector
   */
  plus(other) {
    return new Vector(this.x + other.x, this.y + other.y);
  }

  /**
   * scaling vectors
   * @param {number} factor - scaler
   * @returns {Vector}
   */
  times(factor) {
    return new Vector(this.x * factor, this.y * factor);
  }
}

// /**@typedef {Player | Coin | Lava} ActorClass */

/**
 * @typedef {Object} Actor
 * @property {Vector} pos - current position
 * @property {Vector} size
 * @property {TElements} type - actor category
 * @property {update} update - calc next actor state
 * @property {collide} collide - act to actors collision
 */

// /**@typedef {(pos: Vector, char: LevelCharValue)=>Actor} create */

/**@typedef {(state: State)=>State} collide */

/**@typedef {(deltaTime: number, state: State, keys?: Keys) => Actor } update */

/**@typedef {(pos: Vector, char?: LevelChar) => Actor} create */

class Player {
  /**@type {"player"} */
  #type = "player";

  /**
   * @param {Vector} pos - current position
   * @param {Vector} speed - velocity vector
   */
  constructor(pos, speed) {
    this.pos = pos;
    this.speed = speed;

    //  Player.prototype.size = new Vec(0.8, 1.5);
    this.size = new Vector(0.8, 1.5);
  }

  get type() {
    return this.#type;
  }

  /**@type {update}*/
  update(deltaTime, state, keys) {
    // x speed is zero, unless we press, left, right keys
    let xSpeed = 0;

    if (!keys) throw new Error("in player.update, keys are undefined");

    // console.log(keys);
    // pressing, left, right, applies, -7 or +7 speed, nothing pressed = 0
    if (keys.ArrowLeft) xSpeed -= playerXSpeed;
    if (keys.ArrowRight) xSpeed += playerXSpeed;

    // get, old position, we return this if nothing changes
    let pos = this.pos;

    // new x position
    // apply dt, and grab some speed each frame, and apply to position
    const movedX = pos.plus(new Vector(xSpeed * deltaTime, 0));

    // if, our new position, does not go into a wall
    // apply new pos
    // apply old pos
    if (!state.level.touches(movedX, this.size, Elements.wall)) {
      pos = movedX; // apply new pos
    }

    // =========== move y / jump logic

    // grab some gravity and apply to velocity, each frame
    let ySpeed = this.speed.y + deltaTime * gravity;

    // y position
    // grab some velocity, and apply to position, each frame
    const movedY = pos.plus(new Vector(0, ySpeed * deltaTime));

    // if, y position, it is not in the wall, apply new y pos
    if (!state.level.touches(movedY, this.size, Elements.wall)) {
      pos = movedY;
    } else if (keys.ArrowUp && ySpeed > 0) {
      // we get here only
      // if: hit a wall or floor
      // if: ySpeed > 0 , meaning, we are going down
      // and: arrow up is pressed
      // in that case we can jump again
      ySpeed = -jumpSpeed; // -17
    } else {
      // if: hit a wall or floor, cause: first clause runs, if we do not hit floor
      // and not up key
      ySpeed = 0; // clamp speed on floor or wall
    }

    return new Player(pos, new Vector(xSpeed, ySpeed));
  }

  /**@type {collide}*/
  collide(state) {
    // player does not need collide for now!!
    return state;
  }

  /**@type {create} */
  static create(
    pos, // player original grid position
  ) {
    return new Player(
      // move the player, half unit up ?????
      // this.size = new Vector(0.8, 1.5);
      // so, player is 1.5 => we move it -0.5 up
      pos.plus(new Vector(0, -0.5)),
      new Vector(2, 0), //init speed
    );
  }
}

class Coin {
  // /**@type {Elements} */
  #type = Elements.coin;

  /**
   * @param {Vector} pos - current position (as it wobbles)
   * @param {Vector} basePos - original (coin fix pos)
   * @param {any} wobble - a value, 0 to 2PI, a point on circle
   */
  constructor(pos, basePos, wobble) {
    this.pos = pos;
    this.basePos = basePos;
    this.wobble = wobble;
    //  this.speed = speed;
    this.size = new Vector(0.6, 0.6);
  }

  get type() {
    return this.#type;
  }

  /**@type {update}*/
  update(deltaTime) {
    // this.wobble, is a radian between 0 to 2pi or 6.x , we apply speed to it
    // we apply speed , over time, to move our angle
    const wobble = this.wobble + deltaTime * wobbleSpeed;

    // -1 to +1 * scale factor
    // apply wobbleDist, to effect the distance of wobble from zero
    const wobblePos = Math.sin(wobble) * wobbleDist;

    return new Coin(
      // we go up, down on y-axis
      this.basePos.plus(new Vector(0, wobblePos)),
      this.basePos, // origin position is fixed
      wobble, //radian angle
    );
  }

  /**@type {collide} */
  collide(state) {
    // get other actors (skip, collide with myself), by reference
    // also, this coin is removed
    const filtered = state.actors.filter((a) => a !== this);
    //current game status
    let status = state.status;

    //if no coin is left => win game!!
    if (!filtered.some((a) => a.type === Elements.coin)) {
      status = Status.won;
    }

    // return a new filtered actors, this coin is removed!
    return new State(state.level, filtered, status);
  }

  /**@type {create} */
  static create(pos) {
    // move the original pos a bit for positioning the coin in cell
    let basePos = pos.plus(new Vector(0.2, 0.1));

    return new Coin(
      basePos,
      basePos,
      // basically: we start with random values, so coins spawn at different positions, in our cycle
      Math.random() * Math.PI * 2, //0-1 * 6.x //some random point on circle
    );
  }
}

class Lava {
  /**@type {"lava"} */
  #type = "lava";

  /**
   * class represents 3 types of lava: horizontal, vertical, downward/dripping
   * @param {Vector} pos
   * @param {Vector} speed
   * @param {Vector} [reset] - Optional, respawn position
   */
  constructor(pos, speed, reset = undefined) {
    this.pos = pos;
    this.speed = speed;
    this.size = new Vector(1, 1);
    // when it hits the ground, re-spawns at top again
    this.reset = reset;
  }

  get type() {
    return this.#type;
  }

  /**@type {update}*/
  update(deltaTime, state) {
    // apply deltaTime * speed to position
    // new position = old pos + speed * time
    const newPos = this.pos.plus(this.speed.times(deltaTime));

    if (!state.level.touches(newPos, this.size, Elements.wall)) {
      // if not touching wall, return a new lava with new position, meaning we move -> basically we just applied dt to its current speed and direction
      return new Lava(newPos, this.speed, this.reset);
    } else if (this.reset) {
      //now, if we hit a wall or floor, we get here, and if thi.reset not undefined (for dripping lava), respawn lava
      return new Lava(this.reset, this.speed, this.reset);
    } else {
      // reverse lava direction , x or y , depending on speed/direction
      return new Lava(this.pos, this.speed.times(-1));
    }
  }

  /**@type {collide} */
  collide(state) {
    // return last game state, with lost
    return new State(state.level, state.actors, Status.lost);
  }

  /**@type {create} */
  static create(pos, char) {
    // horizontal lava
    if (char === "=") {
      //                            x-speed
      return new Lava(pos, new Vector(2, 0));

      // vertical lava
    } else if (char === "|") {
      //                                  y-speed
      return new Lava(pos, new Vector(0, 2));
    } else if (char === "v") {
      // dripping lava, y-speed and a respawn position
      return new Lava(pos, new Vector(0, 3), pos);
    }

    // lava char, must be one of the above
    throw new Error("invalid lava type");
  }
}

// character type
const levelChars = {
  ".": "empty",
  "#": "wall",
  "+": "lava",
  "@": Player,
  o: Coin,
  "=": Lava,
  "|": Lava,
  v: Lava,
};

/** type for keys
 * @typedef {keyof typeof levelChars} LevelChar */

/**
 * type for values
 * @typedef {(typeof levelChars)[LevelChar]} LevelCharValue
 */

/**
 * type check for type narrowing
 * @param {string} char
 * @returns {char is LevelChar}
 */
function isLevelChar(char) {
  return Object.hasOwn(levelChars, char);
}

//# from level string, we want to produce::
// a 2d array representing the world/background
// console.log(simpleLevelPlan);
// an array containing the moving objects

export class Level {
  /**
   * a class creating game state from level config
   * @param {string} config
   */
  constructor(config) {
    // break the config string to rows/lines
    //  .trim(), removes the start and end whitespaces from our multiline string,not the /n linebreaks in the middle
    // then [...line], returns an array of strings, ['.', '@', ...]

    /**@type {string[][]} */
    const rows = config
      .trim()
      .split("\n")
      .map((line) => [...line]);

    // we can access any cell now
    //  console.log(rows[2][1]);

    // calc level dimensions, based on original levelConfig
    this.height = rows.length;
    this.width = rows[0].length;

    //an actor, is any moving or independently represented game object
    /**@type {Actor[]} */
    this.startActors = [];

    this.rows = rows.map((row, y) => {
      return row.map((char, x) => {
        //type narrow, and reject unknown level chars
        if (!isLevelChar(char)) {
          throw new Error(`unknown level char: ${char}`);
        }

        // some, types are string and some objects
        /**@type {LevelCharValue} */
        let type = levelChars[char];

        // if type should be an object, eg: Player
        // create a vector position, and push a player object
        if (typeof type !== "string") {
          // position vector, (col, row)
          // here we get the initial position of actor, from levelConfig, and store it an (x,y) on an object
          let pos = new Vector(x, y);

          // create the actor object,
          // each object needs a create method, lava.create()
          // we need to send in the actual char, "=", "|", "v", to know the type of lava
          const actor = type.create(pos, char);

          // push to starting actors
          this.startActors.push(actor);

          // we keep and draw actors from startActors array, with x,y position, and remove them from this.rows,
          // so, this.rows for static stuff
          // and, actors for smooth moving stuff
          type = "empty"; // LevelChar["."] = "empty"
        }

        // return the value from LevelChars
        return type;
      });
    });
  }

  /**
   * (grid background collision)
   * check if a rect.pos is inside our level, or out of bound
   * also, search for a type, eg: if our rect colliding with a wall, return true
   * @param {Vector} pos - top-left of a rect (eg: player)
   * @param {Vector} size - rect width and height
   * @param {TElements} type - background element
   * @returns {boolean}
   */
  touches(pos, size, type) {
    //xStart=2.4, xEnd=3.4 => this rect, on x-axis,
    // is touching, from x=2 and (up to, including) x=4
    // 0->1->2->3->4

    const xStart = Math.floor(pos.x);
    // top-left to top-right
    const xEnd = Math.ceil(pos.x + size.x);

    const yStart = Math.floor(pos.y);
    // top + height
    const yEnd = Math.ceil(pos.y + size.y);

    // we loop from, rows and cols, all the cells that our rect touches
    // check: out of bound
    // check: out target type
    for (let y = yStart; y < yEnd; y++) {
      for (let x = xStart; x < xEnd; x++) {
        // check if we are touching a cell, out of boundaries of level
        const isOut = x < 0 || x >= this.width || y < 0 || y >= this.height;

        // we treat outside as a "wall"
        // if not out: get the cell value
        const place = isOut ? Elements.wall : this.rows[y][x];

        //check for our target, if any of the cells our rect touches, contains, eg: "wall" or something
        if (place === type) return true;
      }
    }

    // target not found
    return false;
  }
}

// const l = new Level(levelConfig);

export class State {
  /**
   * game current state class
   * @param {Level} level - game level start state
   * @param {Actor[]} actors - current state of actors, eg: coins
   * @param {StatusValue} status - game status
   */
  constructor(level, actors, status) {
    // background never changes, this.level.rows
    this.level = level;
    // actors will change
    this.actors = actors;
    this.status = status;

    // console.log(this.level.rows);
  }

  get player() {
    return this.actors.find((a) => a.type === "player");
  }

  /**
   * update game state
   * @param {number} time
   * @param {any} keys
   * @returns {State}
   */
  update(time, keys) {
    // update actors
    const actors = this.actors.map((actor) => actor.update(time, this, keys));

    // create a new game state
    let newState = new State(this.level, actors, this.status);

    // check: game over!!, return last state
    if (newState.status !== Status.playing) return newState;

    const player = newState.player;

    if (!player) throw new Error("in State.update, player is undefined");

    // check: player touches background lava, (there is also: actor lava)
    if (this.level.touches(player.pos, player.size, Elements.lava)) {
      // player loses, return with last state
      return new State(this.level, actors, Status.lost);
    }

    // check: if player collides with other actors
    for (let actor of actors) {
      // skip: player actor
      if (actor.type === "player") continue;

      // check: actor and player collision
      if (overlap(actor, player)) {
        // actor, decides what happens, eg: coin disappears
        //collision, returns a new state
        newState = actor.collide(newState);
      }
    }

    return newState;
  }

  /**
   * start a new game
   * @param {Level} level - starting level
   * @returns {State}
   */
  static start(level) {
    return new State(level, level.startActors, Status.playing);
  }
}

// const level = new Level(levelConfig);

// const game = State.start(level);

// console.log(game.level.startActors);
// console.log(game.player);
// console.log(game.actors);
