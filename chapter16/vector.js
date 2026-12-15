// @ts-check

// game coordinates:
// 1 cell = 1 game unit

// grid coordinates => (3, 2)

// game coordinates (game unit) => (3.5, 2.7)

// screen coordinates => (70px, 54px)

// so if:: 1 game unit = 20px
// screenX = gameX * cellWidth
// screenY = gameY * cellHeight

// pos.x * cellSize
// pos.y * cellSize

// for, actor.size => we also use, a vector width,height

export class Vector {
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
