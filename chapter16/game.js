// @ts-check
// chapter 16 :: project - a platform game

// console.log("game");

// initial level state
const levelConfig = `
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

/**@typedef {Player | Coin | Lava} Actor */

/**@typedef {(pos: Vector, char: LevelCharValue)=>Actor} create */

class Player {
  /**@type {create} */
  static create(pos, char) {}
}

class Coin {
  /**@type {create} */
  static create(pos, char) {}
}

class Lava {
  /**@type {create} */
  static create(pos, char) {}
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

class Level {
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

    console.log(this.rows);
  }
}

const l = new Level(levelConfig);
