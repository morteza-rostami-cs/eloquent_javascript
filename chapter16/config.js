// @ts-check
// 1 game (logical unit) = 20px on screen
// so, 1 * 20 = 20 , 2 * 20 = 40, .5 * 20 = 10 and so on
// also
// level.width * SCALE = screen width
export const SCALE = 20;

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
});

/**@typedef {(typeof Elements)[keyof typeof Elements]} TElements */
