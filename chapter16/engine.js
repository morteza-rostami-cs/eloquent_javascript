//@ts-check

// import * as display from "./display.js";
import { CanvasDisplay } from "./canvas.js";
import { level2Config, levelConfig, Status } from "./config.js";
import { DOMDisplay, elt } from "./display.js";
import { Level, State } from "./game.js";
import { keys, trackKeys } from "./input.js";

/**@typedef {import("./config.js").StatusValue} StatusValue */

/**
 * run animation loop, and pass dt
 * @param {(dt: number)=>boolean} frameFunc
 * @returns {{pause: ()=>void, resume: ()=>void}}
 */
function runAnimation(frameFunc) {
  // at first is null, until we get our first timestamp
  /**@type {number | null} */
  let lastTime = null;

  /**@type {number | null} */
  let frameId = null;
  let paused = false;

  /**
   * game loop
   * @param {number} timestamp
   */
  function frame(timestamp) {
    // reset previous frameId
    frameId = null;
    // break the loop on pause
    if (paused) return;

    // deltaTime
    // we clamp it to 100 for preventing spikes
    if (lastTime !== null) {
      const dt = Math.min(timestamp - lastTime, 100) / 1000;

      // frameFunc(), can return false and stop the loop
      if (frameFunc(dt) === false) return;
    }

    lastTime = timestamp;
    frameId = requestAnimationFrame(frame);
  }

  /**
   * pause/stop animation
   * @returns {void}
   */
  function pause() {
    // if is already paused
    if (paused && frameId === null) return;

    paused = true; // this breaks the loop
    // clean up
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
    }
    frameId = null;
    lastTime = null; // clean old frame time, prevent huge dt spike
  }

  /**
   * resume/start animation loop
   * @returns {void}
   */
  function resume() {
    // if loop is not paused, return
    if (!paused && frameId !== null) return;

    paused = false; //start the loop
    lastTime = null;
    frameId = requestAnimationFrame(frame);
  }

  // initial game loop call
  resume();

  return { pause, resume };
}

/**
 * run one game level
 * @param {Level} level
 * @param {typeof DOMDisplay | typeof CanvasDisplay} Display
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

  // keep last state, before update, just for comparing with new state, and run something once
  let prevState = state;

  // set up event keys
  const { down, clean } = trackKeys(keys);

  return new Promise((resolve) => {
    const { pause, resume } = runAnimation((dt) => {
      // each frame happens here*******************

      // keep track of old state, before update
      prevState = state;

      //update game state (logical)
      state = state.update(dt, down);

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

        // clean down keys events
        clean();

        // clean paused esc key handler
        removeEventListener("keydown", pausedHandler);

        return false; // stop loop
      }
    });

    /**@param {KeyboardEvent} event  */
    function pausedHandler(event) {
      // escape, same key press on one keydown
      if (event.repeat) return;

      if (event.key === keys.Escape) {
        paused = !paused;
      }

      if (paused) pause();
      else resume();
    }

    //esc event listener
    let paused = false;
    window.addEventListener("keydown", pausedHandler);
  });
}

/**
 * run multiple levels, if you win: go to next level
 * @param {string[]} plans
 * @param {typeof DOMDisplay | typeof CanvasDisplay} Display - it should be a more general type later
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

// runGame([levelConfig, level2Config], DOMDisplay);
runGame([levelConfig, level2Config], CanvasDisplay);
