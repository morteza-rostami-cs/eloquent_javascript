// import * as display from "./display.js";
import { DOMDisplay, elt } from "./display.js";
import { Level, levelConfig, State } from "./game.js";

function main() {
  const level = new Level(levelConfig);

  // console.log(game.level);

  const display = new DOMDisplay(document.body, level);
  // console.log(display);

  // call state update, to draw actors
  const state = State.start(level);

  display.syncState(state);
}

main();
