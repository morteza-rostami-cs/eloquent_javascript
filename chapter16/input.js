// @ts-check

/** @typedef {{ ArrowLeft: string, ArrowRight: string, ArrowUp: string, ArrowDown: string, Escape: string }} Keys */

/** @type {Keys} */
export const keys = {
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
  ArrowUp: "ArrowUp",
  ArrowDown: "ArrowDown",
  Escape: "Escape",
};

/**
 * keep track of pressed keys, by switching, true or false
 * @param {Keys} keys - tracked keys {ArrowUp: false}
 * @returns {{down: Keys, clean: ()=>void}}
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

  /**
   * clean up event listeners
   */
  function clean() {
    window.removeEventListener("keydown", track);
    window.removeEventListener("keyup", track);
  }

  return {
    down: keysDown,
    clean,
  };
}
