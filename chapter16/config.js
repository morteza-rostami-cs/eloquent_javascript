// @ts-check
// 1 game (logical unit) = 20px on screen
// so, 1 * 20 = 20 , 2 * 20 = 40, .5 * 20 = 10 and so on
// also
// level.width * SCALE = screen width
export const SCALE = 40;

// player sprite width and height
export const frameWidth = 48;
export const frameHeight = 60;

// game state

export const Status = /**@type {const} */ ({
  playing: "PLAYING",
  lost: "LOST",
  won: "WON",
});

/**@typedef {(typeof Status)[keyof typeof Status]} StatusValue */

export const Elements = /**@type {const} */ ({
  wall: "wall",
  lava: "lava",
  empty: "empty",
  coin: "coin",
  player: "player",
  enemy: "enemy",
});

/**@typedef {(typeof Elements)[keyof typeof Elements]} TElements */

// coin wobble animation
export const wobbleSpeed = 8;
export const wobbleDist = 0.07;

// player movement
export const playerXSpeed = 7;
export const gravity = 30;
export const jumpSpeed = 17;

// levels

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
