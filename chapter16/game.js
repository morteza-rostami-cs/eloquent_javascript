// @ts-check
// chapter 16 :: project - a platform game

import { Status } from "./config.js";

/**@typedef {import("./config").StatusValue} StatusValue */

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
 * @property {"player" | "coin" | "lava"} type - actor category
 * @property {()=>void} update - calc next actor state
 */

// /**@typedef {(pos: Vector, char: LevelCharValue)=>Actor} create */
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
    this.size = new Vector(0.8, 0.8);
  }

  get type() {
    return this.#type;
  }

  update() {}

  /**@type {create} */
  static create(
    pos, // player original grid position
  ) {
    console.log(pos);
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
  /**@type {"coin"} */
  #type = "coin";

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
    this.size = new Vector(0.2, 0.2);
  }

  get type() {
    return this.#type;
  }

  update() {}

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
    this.size = new Vector(0.5, 0.5);
    // when it hits the ground, re-spawns at top again
    this.reset = reset;
  }

  get type() {
    return this.#type;
  }

  update() {}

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

    //  console.log(this.rows);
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

    console.log(this.level.rows);
  }

  get player() {
    return this.actors.find((a) => a.type === "player");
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
