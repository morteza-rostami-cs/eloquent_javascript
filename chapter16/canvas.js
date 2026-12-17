// @ts-check

import { Elements, frameHeight, frameWidth, SCALE, Status } from "./config.js";
import { Level, Player } from "./game.js";

/**@typedef {import("./game.js").State} State */
/**@typedef {import("./config.js").StatusValue} StatusValue */
/**@typedef {import("./collision.js").Actor} Actor  */

/**
 * flip an image horizontally on canvas
 * @param {CanvasRenderingContext2D} context
 * @param {number} aroundX - x position we flip around this point
 */
function flipH(context, aroundX) {
  // save canvas state in a stack
  // context.save();

  // move origin, to 100,0
  context.translate(aroundX, 0);
  // flip horizontally, using -1
  context.scale(-1, 1);
  // mirror the original image position on canvas
  context.translate(-aroundX, 0);

  // draw(); // draw flipped image

  // context.restore(); // restore last saved state
}

// canvas display for platform game

export class CanvasDisplay {
  /**
   * @param {HTMLElement} parent
   * @param {Level} level
   */
  constructor(parent, level) {
    this.canvas = document.createElement("canvas");

    // set the canvas w,h, with max size, 600, 450 => cause: we want to scroll the canvas as player moves
    this.canvas.width = Math.min(600, level.width * SCALE);
    this.canvas.height = Math.min(450, level.height * SCALE);

    // add canvas to parent
    parent.appendChild(this.canvas);

    //get the context
    this.cx = this.canvas.getContext("2d");

    if (!this?.cx) throw new Error("no canvas context");

    // if true => flip player horizontally, for moving left and right, so sprite faces different directions
    // speed goes to zero, but this value keeps the last direction, player was facing
    this.flipPlayer = false;

    // canvas edges/sides, in grid coordinates, row, col
    //  basically:: how many cells
    // this, is a state, for describing what portion of world/logical units is visible, in our view port
    //eg: left = 10 , means we render view, starting from cellX = 10
    this.viewport = {
      left: 0, //start from, col = 0, row=0
      top: 0,
      width: this.canvas.width / SCALE,
      height: this.canvas.height / SCALE,
    };

    // load background sprites, wall, lava, coin
    this.sprites = document.createElement("img");
    this.sprites.src = "../sprites_big.png";

    // load player sprite
    this.playerSprite = document.createElement("img");
    this.playerSprite.src = "../player_big.png";

    // we use this to get the image width, by adding it to, sprite bounding box width
    // this.playerXOverlap = 4;
  }

  /**
   * draw player sprite
   * @param {Actor} player
   * @param {number} x - player x screen pos
   * @param {number} y - y screen pos
   * @param {number} width - player bounding box size in px
   * @param {number} height - player bounding box size in px
   */
  drawPlayer(player, x, y, width, height) {
    // we increase width for image, cause collision box is smaller
    // width += this.playerXOverlap * 2; // increase by 8px
    // shift x pos by 4px to left, to align image with collision box
    // x -= this.playerXOverlap;

    if (!player?.speed) throw new Error("player does not have a prop speed");

    // if player moving, and x speed negative, set flip the player sprite state
    // remember: player sprite default direction is facing right
    if (player.speed.x !== 0) {
      // true if moving left
      // false, if moving right
      // and if standing, we already have a direction, until player moves again
      this.flipPlayer = player.speed.x < 0;
    }

    // select the sprite tile

    // sprite 8 (0-9) is the standing sprite
    let tile = 8;

    // player going up or down, shoe jump sprite
    if (player.speed.y !== 0) {
      tile = 9;
    } else if (player.speed.x !== 0) {
      // if not jumping and moving left or right
      // go through a cycle of 0 to 7 , walking sprites
      tile = Math.floor(Date.now() / 100) % 8;

      // formula:
      // 0ms / 100 = 0 - so until we get to 100 is zero
      // 100ms / 100 = 1
      // 200ms / 100 = 2

      // 2000ms / 100 = 20 and 20 % 8 = 4

      // as long as we go up by 1 and we do modulo by 8, we are always trapped in 0 to 7 cycle
      // eg: 16 % 8 = 0 , also 800 % 8 = 0
      // remainder of division by 8 is always, between 0-7
      // here: / 100 , just gives us a longer sprite frame, cause: from 0ms to 100 , we get 0 % 8 = 0 => which is frame one or our sprite
    }

    // size of image drawing area on canvas, for now: set it based on bounding box
    const drawWidth = width + 5;
    const drawHeight = height;

    // draw player sprite here, align horizontally, and with bottom of collision box
    const drawX = x + (width - drawWidth) / 2;
    const drawY = y + height - drawHeight;

    this.cx.save();

    // flip player to face left
    if (this.flipPlayer) {
      flipH(
        this.cx,
        // x + width / 2, //center of player
        drawX + drawWidth / 2,
      );
    }

    // const tileX = tile * width;
    // console.log(tileX, tile);

    // draw flipped player
    //this.cx.drawImage(
    //   otherSprites,
    //   tileX, 0, width, height,
    //   x, y, width, height
    // );
    this.cx.drawImage(
      this.playerSprite,
      tile * frameWidth,
      0,
      frameWidth,
      frameHeight,
      drawX,
      drawY,
      drawWidth,
      drawHeight,
    );

    // for frames that there no flip, we just render the player normally
    this.cx.restore();
  }

  /**
   * draw moving actors, player, coin, lava
   * @param {Actor[]} actors
   */
  drawActors(actors) {
    for (let actor of actors) {
      // px, width and height, (convert logical units)
      const width = actor.size.x * SCALE;
      const height = actor.size.y * SCALE;

      // px, position, considering, view-port edges
      const x = (actor.pos.x - this.viewport.left) * SCALE;
      const y = (actor.pos.y - this.viewport.top) * SCALE;

      if (actor.type === Elements.player) {
        this.drawPlayer(actor, x, y, width, height);
      } else {
        // other actors, coin , lava etc...
        // each sprite tile width is 40px
        const tileX = (actor.type === Elements.coin ? 2 : 1) * SCALE;

        this.cx.drawImage(
          this.sprites,
          tileX,
          0,
          width,
          height,
          x,
          y,
          width,
          height,
        );
      }
    }
  }

  /**
   * based on game.status, draw a different background color
   * @param {StatusValue} status
   */
  clearDisplay(status) {
    if (status === Status.won) this.cx.fillStyle = "rgb(68, 191, 255)";
    else if (status === Status.lost) this.cx.fillStyle = "rgb(44, 136, 214)";
    else this.cx.fillStyle = "rgb(52, 166, 251)";

    this.cx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * draw static game background
   * @param {Level} level
   */
  drawBackground(level) {
    // view port, has eg: 2.5 , so it is logical coordinate, but contains the decimal part
    const { left, top, width, height } = this.viewport;

    // lets floor, to get int, row, col coordinate, for drawing a grid of cells
    const xStart = Math.floor(left);
    const xEnd = Math.floor(left + width);
    const yStart = Math.floor(top);
    const yEnd = Math.floor(top + height);

    // render grid of , row, col
    for (let y = yStart; y < yEnd; y++) {
      for (let x = xStart; x < xEnd; x++) {
        // get the cell type, wall, laval ...
        const tile = level.rows[y][x];

        // skip empty tiles, just background color
        if (tile === Elements.empty) continue;

        // screen coordinates
        // x start=10 , then in our loop, we get to x=20
        // camera is already at x=10 game units, so, we need to subtract that
        // 20 - 10 = 10
        // start from 10, to 20 , is just 10 distance
        const screenX = (x - left) * SCALE;
        const screenY = (y - top) * SCALE;

        // if laval, pick the second sprite, and if wall , first sprite
        // scale = 20px, each sprite width is 20px
        //each sprite image, is 40px, for some reason
        const tileX = tile === Elements.lava ? SCALE : 0;
        // const tileX = 40;

        this.cx.drawImage(
          this.sprites,
          tileX, // viewport on sprite
          0,
          SCALE,
          SCALE,
          screenX,
          screenY,
          SCALE,
          SCALE,
        );
      }
    }
  }

  /**
   * @param {State} state
   * @returns {void}
   */
  syncState(state) {
    // camera
    this.updateViewport(state);

    // clear canvas
    this.clearDisplay(state.status);

    // draw background world
    this.drawBackground(state.level);

    // draw moving actors
    this.drawActors(state.actors);
  }

  /**
   * draw ui hud
   * @param {number} lives
   * @returns {void}
   */
  drawUi(lives) {}

  /**
   * camera scrolls to follow player
   * @param {State} state
   * @returns {void}
   */
  updateViewport(state) {
    const view = this.viewport;
    // some margin, between player and view port edges
    const margin = view.width / 3; // 1/3 of view-port width
    const player = state.player;

    if (!player) throw new Error("state has not player");

    // player center, by adding half a size of player rect to it's position
    const center = player.pos.plus(player.size.times(0.5));

    // boundary checks, when player gets closer to view-port edges, we adjust the view port, to show more of the logical world and keep the player in the center
    if (center.x < view.left + margin) {
      // if negative, clamp to 0
      view.left = Math.max(center.x - margin, 0);
    } else if (center.x > view.left + view.width - margin) {
      // clamp, in case we go out of bound of level.width
      view.left = Math.min(
        center.x + margin - view.width,
        state.level.width - view.width,
      );
    }

    // y-axis
    if (center.y < view.top + margin) {
      view.top = Math.max(center.y - margin, 0);
    } else if (center.y > view.top + view.height - margin) {
      view.top = Math.min(
        center.y + margin - view.height,
        state.level.height - view.height, // clamp
      );
    }
  }

  clear() {
    this.canvas.remove();
  }
}
