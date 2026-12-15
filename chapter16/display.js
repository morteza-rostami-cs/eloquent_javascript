// @ts-check

import { SCALE } from "./config.js";
import { Level, State } from "./game.js";

/**@typedef {import("./game.js").Actor} Actor */

/**
 * helper: create DOM elements
 * @template {keyof HTMLElementTagNameMap} T
 * @param {T} name - element name, eg: div
 * @param {Record<string, string>} attrs - html attributes
 * @param {...(Node | string)} children - text or dom nodes (rest parameter)
 * @returns {HTMLElementTagNameMap[T]}
 */
function elt(name, attrs, ...children) {
  // create element
  const dom = document.createElement(name);

  //set attributes
  for (let attr of Object.keys(attrs)) {
    dom.setAttribute(attr, attrs[attr]);
  }

  // append children
  for (let child of children) {
    if (typeof child !== "string") {
      dom.appendChild(child);
    } else {
      // child is string, so make a text node
      const text = document.createTextNode(child);
      dom.appendChild(text);
    }
  }

  // elt(div, {}, elt(p, {}), elt(div, {}))
  //return the element, so we can nest elt calls
  return dom;
}

// const div = elt(
//   "div",
//   { class: "game", style: "display: flex; gap: 4px;" },

//   elt("p", { class: "para", style: "color: red;" }, "what is up"),
//   elt(
//     "div",
//     { class: "msg", style: "background: lightblue;" },
//     "shit goes down",
//   ),
// );
// // document.body.appendChild(div);
// console.log(div);
// document.body.appendChild(div);

/**
 * draw game level (background only, not actors!)
 * @param {Level} level
 * @returns {HTMLTableElement}
 */
function drawGrid(level) {
  return elt(
    "table",
    {
      class: "background",
      style: `width: ${level.width * SCALE}px`,
    },
    // now, go over level rows
    ...level.rows.map((row) => {
      return elt(
        "tr",
        // size of table row
        { style: `height: ${SCALE}px` },
        ...row.map((type) => {
          // get type name in each cell class name, wall etc
          return elt("td", { class: type });
        }),
      );
    }),
  );
}

/**
 * create a div, with actors children, what we are doing here is this: basically, we render all actors inside a div, into our DOM, but the position each actor (absolute) in its x,y pos!!
 * @param {Actor[]} actors - [player, coin, coin, lava]
 * @returns {HTMLElement}
 */
function drawActors(actors) {
  return elt(
    "div",
    {},
    ...actors.map((actor) => {
      // dom rect element for each actor
      const rect = elt("div", {
        class: `actor ${actor.type}`,
      });

      rect.style.width = `${actor.size.x * SCALE}px`;
      rect.style.height = `${actor.size.y * SCALE}px`;
      // position, top-left
      rect.style.left = `${actor.pos.x * SCALE}px`;
      rect.style.top = `${actor.pos.y * SCALE}px`;

      return rect;
    }),
  );
}

export class DOMDisplay {
  /**
   * @param {any} parent
   * @param {Level} level
   */
  constructor(parent, level) {
    // main game container, and we render game level inside it
    this.dom = elt("div", { class: "game" }, drawGrid(level));

    /**
     * null or a div elements, containing actors
     * we keep a reference, to remove the node later
     * @type {HTMLElement | null} */
    this.actorLayer = null;

    // add display container to parent, body or something
    parent.appendChild(this.dom);
  }

  /** remove game container */
  clear() {
    this.dom.remove();
  }
}

/**
 * update game state and apply changes
 * @param {State} state
 * @returns {void}
 */
DOMDisplay.prototype.syncState = function (state) {
  // remove old actors
  if (this.actorLayer) this.actorLayer.remove();

  // build dom elements based on actors state
  this.actorLayer = drawActors(state.actors);
  // append actors div, to game.div
  this.dom.appendChild(this.actorLayer);

  // set game status, on dom
  // so, we can apply different style to our actors, based on game status
  this.dom.className = `game ${state.status}`;

  this.scrollPlayerIntoView(state);
};

/**
 * draw ui elements inside game.div
 * @param {number} lives
 */
DOMDisplay.prototype.drawUi = function (lives) {
  const ui = document.createElement("div");
  ui.className = "ui";

  const livesEl = document.createElement("div");
  livesEl.innerText = String(lives + " ❤️");
  // livesEl.style.background = "red";
  livesEl.style.padding = "3px";

  ui.appendChild(livesEl);

  this.dom.appendChild(ui);
};

/**
 * scroll game container and follow player around, keep it into view
 * @param {State} state
 *
 */
DOMDisplay.prototype.scrollPlayerIntoView = function (state) {
  // clientWidth = inner width of our game.div, including padding, basically, all the space that scrolling out of
  const width = this.dom.clientWidth;
  const height = this.dom.clientHeight;

  //set some margin, 1/3 of game.div width, so basically, player should be always 1/3 of width, be away from the edge of view port, and camera adjusts, for that to happen
  const margin = width / 3;

  // the viewport edges coordinates
  const left = this.dom.scrollLeft;
  const right = left + width;
  const top = this.dom.scrollTop;
  const bottom = top + height;

  //  get player center coordinates
  const player = state.player;

  if (!player) throw new Error("state.player, is undefined");

  // add half the size of player w,h to top-left position of player, that gives it's center
  // size * 0.5 , it scales down, x,y in half, so half of player rect
  const halfSize = player.size.times(0.5);
  const center = player.pos.plus(halfSize).times(SCALE); //scale to px, screen value

  // check, boundaries, so for eg:
  // if player gets closer to left edge than: left + margin => then scroll 1 margin to left
  if (center.x < left + margin) {
    this.dom.scrollLeft = center.x - margin;
  } else if (center.x > right - margin) {
    // getting in, right - margin area
    // - width :: cause: we are setting the scroll-left of container
    this.dom.scrollLeft = center.x + margin - width;
  }

  // scroll y
  if (center.y < top + margin) {
    // up is -y and down +y
    this.dom.scrollTop = center.y - margin; // -margin goes up
  } else if (center.y > bottom - margin) {
    // scroll down
    // - height => cause we position the rect bottom, not top-left, so, subtract 1 height
    this.dom.scrollTop = center.y + margin - height;
  }
};

export { elt };
