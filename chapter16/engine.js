//@ts-check

// import * as display from "./display.js";
import { Status } from "./config.js";
import { DOMDisplay, elt } from "./display.js";
import { Level, level2Config, levelConfig, State } from "./game.js";
import { keys, trackKeys } from "./input.js";

/**@typedef {import("./config.js").StatusValue} StatusValue */

/**
 * run animation loop, and pass dt
 * @param {(dt: number)=>boolean} frameFunc
 * @returns {void}
 */
function runAnimation(frameFunc) {
  // at first is null, until we get our first timestamp
  /**@type {number | null} */
  let lastTime = null;

  /**
   * game loop
   * @param {number} timestamp
   */
  function frame(timestamp) {
    // deltaTime
    // we clamp it to 100 for preventing spikes
    if (lastTime !== null) {
      const dt = Math.min(timestamp - lastTime, 100) / 1000;

      // frameFunc(), can return false and stop the loop
      if (frameFunc(dt) === false) return;
    }

    lastTime = timestamp;
    requestAnimationFrame(frame);
  }

  // initial game loop call
  requestAnimationFrame(frame);
}

// set up event keys
const keyboards = trackKeys(keys);

/**
 * run one game level
 * @param {Level} level
 * @param {typeof DOMDisplay} Display
 * @param {number} lives - player lives, for entire game
 * @returns {Promise<StatusValue>}
 */
function runLevel(level, Display, lives) {
  // create a display, cause: we might have different displays, for DOM or canvas and so on
  const display = new Display(document.body, level);

  // start new game
  let state = State.start(level);

  // some time, before we return false and stop game loop, after game is over
  // 1 second , to show game result , after win or lose
  let ending = 1;

  let prevState = state;

  return new Promise((resolve) => {
    runAnimation((dt) => {
      // each frame happens here*******************

      // keep track of old state, before update
      prevState = state;

      //update game state (logical)
      state = state.update(dt, keyboards);

      // the first time status becomes lost => run this once
      if (prevState.status === Status.playing && state.status === Status.lost) {
        // window.alert("fuck");
        lives--;
      }

      // update game display (visual)
      display.syncState(state);

      // draw ui
      display.drawUi(lives);

      if (state.status === Status.playing) {
        return true; //get the next frame, in loop
      } else if (ending > 0) {
        ending -= dt;
        return true;
      } else {
        // clean up and stop loop
        display.clear();
        // resolve promise, with game state: win, lose
        resolve(state.status);
        return false; // stop loop
      }
    });
  });
}

/**
 * run multiple levels, if you win: go to next level
 * @param {string[]} plans
 * @param {typeof DOMDisplay} Display - it should be a more general type later
 * @returns {Promise<void>}
 */
async function runGame(plans, Display) {
  // current game state:===========

  // player lives
  let lives = 3;

  //=============

  // only go to next loop, if "won"
  //if, not increment level => loop runs the same level again! cause: plans[0]
  for (let level = 0; level < plans.length; ) {
    // game over
    if (lives <= 0) {
      window.alert("Game Over!");
      break;
    }

    // if not over, then run another level
    const status = await runLevel(
      // create level object from level string
      new Level(plans[level]),
      Display,
      lives,
    );

    // each time, we get, status = "lost" => remove one life
    if (status === Status.lost) {
      lives--;
    }

    // if win, go to next level
    if (status === Status.won) level++;
  }

  console.log("you have won");
}

runGame([levelConfig, level2Config], DOMDisplay);
