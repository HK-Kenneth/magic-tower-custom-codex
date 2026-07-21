"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.renderer = (() => {
  const tileSize = 48;
  const { TILE, ENEMY_TILES } = PixelTower;

  function draw(context, { world, floorIndex, player }) {
    const { map } = PixelTower;
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    for (let y = 0; y < map.height; y += 1) {
      for (let x = 0; x < map.width; x += 1) {
        drawTile(context, x, y, map.tileAt(world, floorIndex, x, y));
      }
    }
    drawPlayer(context, player.x, player.y);
  }

  function drawTile(context, x, y, tile) {
    const px = x * tileSize;
    const py = y * tileSize;

    if (tile === TILE.WALL) {
      context.fillStyle = "#292d4d";
      context.fillRect(px, py, tileSize, tileSize);
      context.fillStyle = "#42476d";
      context.fillRect(px + 3, py + 3, 42, 18);
      context.fillRect(px + 3, py + 27, 19, 18);
      context.fillRect(px + 27, py + 27, 18, 18);
      return;
    }

    context.fillStyle = (x + y) % 2 ? "#171a30" : "#1b1e36";
    context.fillRect(px, py, tileSize, tileSize);
    context.fillStyle = "#242743";
    context.fillRect(px + 5, py + 7, 3, 3);
    context.fillRect(px + 36, py + 34, 4, 2);

    if (tile === TILE.UPSTAIRS || tile === TILE.DOWNSTAIRS) {
      drawStaircase(context, px, py, tile === TILE.UPSTAIRS);
    }
    if (tile === TILE.YELLOW_KEY) drawKey(context, px, py);
    if (tile === TILE.YELLOW_DOOR) drawDoor(context, px, py);
    if (tile === TILE.RED_CRYSTAL || tile === TILE.BLUE_CRYSTAL) {
      drawCrystal(context, px, py, tile);
    }
    if (tile === TILE.POTION) drawPotion(context, px, py);
    if (ENEMY_TILES.includes(tile)) drawEnemy(context, px, py, tile);
  }

  function drawStaircase(context, px, py, pointsUp) {
    context.fillStyle = "#101224";
    context.fillRect(px + 8, py + 6, 32, 36);
    context.fillStyle = pointsUp ? "#8ce8d8" : "#7381c6";
    for (let step = 0; step < 4; step += 1) {
      const y = pointsUp ? py + 32 - step * 7 : py + 11 + step * 7;
      context.fillRect(px + 10 + step * 4, y, 26 - step * 4, 5);
    }
  }

  function drawKey(context, px, py) {
    context.fillStyle = "#ffd166";
    context.fillRect(px + 11, py + 12, 16, 16);
    context.fillStyle = "#171a30";
    context.fillRect(px + 16, py + 17, 6, 6);
    context.fillStyle = "#ffd166";
    context.fillRect(px + 24, py + 19, 14, 6);
    context.fillRect(px + 33, py + 24, 5, 7);
  }

  function drawDoor(context, px, py) {
    context.fillStyle = "#9b671f";
    context.fillRect(px + 8, py + 5, 32, 40);
    context.fillStyle = "#e7af3d";
    context.fillRect(px + 12, py + 9, 24, 32);
    context.fillStyle = "#fff0a6";
    context.fillRect(px + 29, py + 25, 4, 4);
  }

  function drawCrystal(context, px, py, type) {
    context.fillStyle = type === TILE.RED_CRYSTAL ? "#ff5c6c" : "#55a7ff";
    context.beginPath();
    context.moveTo(px + 24, py + 7);
    context.lineTo(px + 37, py + 20);
    context.lineTo(px + 30, py + 40);
    context.lineTo(px + 18, py + 40);
    context.lineTo(px + 11, py + 20);
    context.closePath();
    context.fill();
  }

  function drawPotion(context, px, py) {
    context.fillStyle = "#d9e2ff";
    context.fillRect(px + 19, py + 9, 10, 8);
    context.fillStyle = "#e85f82";
    context.fillRect(px + 13, py + 18, 22, 23);
    context.fillStyle = "#ff9aad";
    context.fillRect(px + 17, py + 22, 6, 13);
  }

  function drawPlayer(context, x, y) {
    const px = x * tileSize;
    const py = y * tileSize;
    context.fillStyle = "#ffd166";
    context.fillRect(px + 15, py + 8, 18, 14);
    context.fillStyle = "#f1a65a";
    context.fillRect(px + 18, py + 13, 12, 12);
    context.fillStyle = "#5aa9e6";
    context.fillRect(px + 13, py + 25, 22, 16);
    context.fillStyle = "#e9f5ff";
    context.fillRect(px + 31, py + 25, 4, 14);
    context.fillStyle = "#0d1020";
    context.fillRect(px + 27, py + 16, 3, 3);
  }

  function drawEnemy(context, px, py, type) {
    const colours = {
      [TILE.ENEMY_MOSS_CRAWLER]: ["#5ca65c", "#9ad66f"],
      [TILE.ENEMY_EMBER_HORN]: ["#b65a3c", "#ff9b54"],
      [TILE.ENEMY_VOID_SENTINEL]: ["#7550a8", "#c08cff"]
    };
    const [body, eyes] = colours[type];
    context.fillStyle = body;
    context.fillRect(px + 10, py + 15, 28, 25);
    context.fillRect(px + 14, py + 9, 6, 8);
    context.fillRect(px + 28, py + 9, 6, 8);
    context.fillStyle = eyes;
    context.fillRect(px + 15, py + 23, 6, 5);
    context.fillRect(px + 27, py + 23, 6, 5);
    context.fillStyle = "#171a30";
    context.fillRect(px + 17, py + 24, 2, 2);
    context.fillRect(px + 29, py + 24, 2, 2);
  }

  return { draw };
})();
