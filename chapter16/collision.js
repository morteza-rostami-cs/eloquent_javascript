// @ts-check

/**@typedef {import("./game.js").Actor} Actor */

/**
 * check: 2 actor rect s overlap, true on overlap
 * @param {Actor} actor1
 * @param {Actor} actor2
 * @returns {boolean}
 */
export function overlap(actor1, actor2) {
  // a.right > b.left
  // a.left < b.right
  // a.bottom > b.top
  // a.top < b.bottom
  const a = {
    left: actor1.pos.x,
    right: actor1.pos.x + actor1.size.x,
    top: actor1.pos.y,
    bottom: actor1.pos.y + actor1.size.y,
  };

  const b = {
    left: actor2.pos.x,
    right: actor2.pos.x + actor2.size.x,
    top: actor2.pos.y,
    bottom: actor2.pos.y + actor2.size.y,
  };

  return (
    a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom
  );
}

/**
 *@param {Actor} actor1
 *@param {Actor} actor2
 */
export function bottomToTop(actor1, actor2) {
  let flag = false;
  const margin = 0.3;

  // check that player is falling, vertical speed positive
  if (!actor1?.speed) throw new Error("actor does not have speed");
  if (actor1.speed.y <= 0) return flag;

  const a = {
    left: actor1.pos.x,
    right: actor1.pos.x + actor1.size.x,
    top: actor1.pos.y,
    bottom: actor1.pos.y + actor1.size.y,
  };

  const b = {
    left: actor2.pos.x,
    right: actor2.pos.x + actor2.size.x,
    top: actor2.pos.y,
    bottom: actor2.pos.y + actor2.size.y,
  };

  if (a.right > b.left && a.left < b.right) {
    if (a.bottom > b.top - margin && a.bottom < b.top) {
      flag = true;
    }
  }

  return flag;
}
