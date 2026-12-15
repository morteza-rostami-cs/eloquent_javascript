// @ts-check

/** @typedef {{ ArrowLeft: boolean, ArrowRight: boolean, ArrowUp: boolean, ArrowDown: boolean }} Keys */

/** @type {Keys} */
export const keys = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false,
};

/**
 * keep track of pressed keys, by switching, true or false
 * @param {Keys} keys - tracked keys {ArrowUp: false}
 * @returns {Keys}
 */
export function trackKeys(keys) {
  // keep keys down
  const keysDown = Object.create(null);

  /**
   * handle key events
   * @param {KeyboardEvent} event
   */
  function track(event) {
    //if it is one of keys we track, include it
    // on keydown, key: true
    // on keyup, key: false
    if (event.key in keys) {
      keysDown[event.key] = event.type === "keydown";
      // prevent default browser action, like scrolling page and so on
      event.preventDefault();
    }
  }
  // set event listeners
  window.addEventListener("keydown", track);
  window.addEventListener("keyup", track);

  return keysDown;
}
