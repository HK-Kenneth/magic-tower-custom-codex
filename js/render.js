"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.renderer = (() => {
  const tileSize = PixelTower.TILE_SIZE;
  const { TILE, ASSET } = PixelTower;

  function draw(context, { world, floorIndex, player }) {
    const { map } = PixelTower;
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    for (let y = 0; y < map.height; y += 1) {
      for (let x = 0; x < map.width; x += 1) {
        drawTile(context, x, y, map.tileAt(world, floorIndex, x, y));
      }
    }
    drawEntities(context, world[floorIndex]);
    drawPlayer(context, player);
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

    if (tile === TILE.LAVA) {
      drawLava(context, px, py);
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
    if (tile === TILE.YELLOW_KEY) drawKey(context, px, py, "#ffd166");
    if (tile === TILE.RED_KEY) drawKey(context, px, py, "#ff5c6c");
    if (tile === TILE.BLUE_KEY) drawKey(context, px, py, "#55a7ff");
    if (tile === TILE.YELLOW_DOOR) {
      drawDoor(context, px, py, "#9b671f", "#e7af3d", "#fff0a6");
    }
    if (tile === TILE.RED_DOOR) {
      drawDoor(context, px, py, "#7e2836", "#d94058", "#ffb0bb");
    }
    if (tile === TILE.BLUE_DOOR) {
      drawDoor(context, px, py, "#245b91", "#397fd1", "#b9e0ff");
    }
    if (tile === TILE.RED_CRYSTAL || tile === TILE.BLUE_CRYSTAL) {
      drawCrystal(context, px, py, tile);
    }
    if (tile === TILE.POTION) drawPotion(context, px, py);
    if (tile === TILE.RED_POTION) drawLargePotion(context, px, py, "#d94058", "#ff8092");
    if (tile === TILE.BLUE_POTION) drawLargePotion(context, px, py, "#397fd1", "#83c5ff");
    if (tile === TILE.IRON_SWORD) drawSword(context, px, py);
    if (tile === TILE.IRON_SHIELD) drawShield(context, px, py);
    if (tile === TILE.GATE) drawGate(context, px, py);
    if (tile === TILE.EXP_SHOP) drawExpShop(context, px, py);
    if (tile === TILE.COIN_SHOP) drawCoinShop(context, px, py);
    if (tile === TILE.ADVANCED_COIN_SHOP) drawAdvancedCoinShop(context, px, py);
  }

  function drawLava(context, px, py) {
    context.fillStyle = "#6e1f24";
    context.fillRect(px, py, tileSize, tileSize);
    context.fillStyle = "#d9472f";
    context.fillRect(px + 4, py + 8, 18, 7);
    context.fillRect(px + 25, py + 27, 19, 8);
    context.fillStyle = "#ff9b42";
    context.fillRect(px + 10, py + 18, 29, 6);
    context.fillRect(px + 5, py + 38, 15, 5);
    context.fillStyle = "#ffd166";
    context.fillRect(px + 16, py + 20, 10, 3);
    context.fillRect(px + 31, py + 29, 8, 3);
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

  function drawKey(context, px, py, colour) {
    context.fillStyle = colour;
    context.fillRect(px + 11, py + 12, 16, 16);
    context.fillStyle = "#171a30";
    context.fillRect(px + 16, py + 17, 6, 6);
    context.fillStyle = colour;
    context.fillRect(px + 24, py + 19, 14, 6);
    context.fillRect(px + 33, py + 24, 5, 7);
  }

  function drawDoor(context, px, py, frameColour, panelColour, knobColour) {
    context.fillStyle = frameColour;
    context.fillRect(px + 8, py + 5, 32, 40);
    context.fillStyle = panelColour;
    context.fillRect(px + 12, py + 9, 24, 32);
    context.fillStyle = knobColour;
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

  function drawLargePotion(context, px, py, liquidColour, highlightColour) {
    context.fillStyle = "#d9e2ff";
    context.fillRect(px + 17, py + 6, 14, 9);
    context.fillRect(px + 13, py + 15, 22, 5);
    context.fillStyle = liquidColour;
    context.fillRect(px + 10, py + 20, 28, 22);
    context.fillStyle = highlightColour;
    context.fillRect(px + 15, py + 24, 7, 12);
  }

  function drawSword(context, px, py) {
    context.fillStyle = "#e2e7ef";
    context.fillRect(px + 25, py + 7, 6, 25);
    context.fillRect(px + 22, py + 10, 12, 6);
    context.fillStyle = "#8993a4";
    context.fillRect(px + 18, py + 29, 20, 5);
    context.fillStyle = "#9b671f";
    context.fillRect(px + 25, py + 34, 6, 9);
  }

  function drawShield(context, px, py) {
    context.fillStyle = "#8993a4";
    context.beginPath();
    context.moveTo(px + 10, py + 10);
    context.lineTo(px + 38, py + 10);
    context.lineTo(px + 35, py + 32);
    context.lineTo(px + 24, py + 42);
    context.lineTo(px + 13, py + 32);
    context.closePath();
    context.fill();
    context.fillStyle = "#cbd2dc";
    context.fillRect(px + 21, py + 14, 6, 21);
    context.fillRect(px + 15, py + 21, 18, 6);
  }

  function drawGate(context, px, py) {
    context.fillStyle = "#6d7485";
    context.fillRect(px + 7, py + 5, 34, 6);
    context.fillRect(px + 7, py + 37, 34, 6);
    context.fillRect(px + 10, py + 5, 6, 38);
    context.fillRect(px + 21, py + 5, 6, 38);
    context.fillRect(px + 32, py + 5, 6, 38);
    context.fillStyle = "#b5bdca";
    context.fillRect(px + 11, py + 8, 2, 26);
    context.fillRect(px + 22, py + 8, 2, 26);
    context.fillRect(px + 33, py + 8, 2, 26);
  }

  function drawExpShop(context, px, py) {
    context.fillStyle = "#49306f";
    context.fillRect(px + 7, py + 24, 34, 18);
    context.fillStyle = "#8f68c9";
    context.fillRect(px + 10, py + 27, 28, 5);
    context.fillStyle = "#c08cff";
    context.beginPath();
    context.moveTo(px + 24, py + 5);
    context.lineTo(px + 34, py + 16);
    context.lineTo(px + 24, py + 25);
    context.lineTo(px + 14, py + 16);
    context.closePath();
    context.fill();
    context.fillStyle = "#f2d8ff";
    context.fillRect(px + 22, py + 10, 4, 9);
  }

  function drawCoinShop(context, px, py) {
    context.fillStyle = "#80551c";
    context.fillRect(px + 6, py + 25, 36, 17);
    context.fillStyle = "#d4952f";
    context.fillRect(px + 9, py + 28, 30, 5);
    context.fillStyle = "#ffd166";
    context.fillRect(px + 16, py + 7, 16, 16);
    context.fillStyle = "#fff0a6";
    context.fillRect(px + 20, py + 10, 5, 10);
  }

  function drawAdvancedCoinShop(context, px, py) {
    context.fillStyle = "#593b18";
    context.fillRect(px + 4, py + 21, 40, 21);
    context.fillStyle = "#e7af3d";
    context.fillRect(px + 7, py + 24, 34, 6);
    context.fillRect(px + 7, py + 35, 34, 4);
    context.fillStyle = "#ffd166";
    context.fillRect(px + 12, py + 6, 10, 10);
    context.fillRect(px + 26, py + 6, 10, 10);
    context.fillRect(px + 19, py + 10, 10, 13);
    context.fillStyle = "#fff0a6";
    context.fillRect(px + 22, py + 12, 4, 8);
  }

  function drawPlayer(context, player) {
    const px = player.x * tileSize;
    const py = player.y * tileSize;
    const drawers = {
      up: drawPlayerUp,
      down: drawPlayerDown,
      left: drawPlayerLeft,
      right: drawPlayerRight
    };
    drawers[player.direction](context, px, py, player.walkFrame);
  }

  function drawPlayerUp(context, px, py, frame) {
    context.fillStyle = "#ffd166";
    context.fillRect(px + 15, py + 8, 18, 14);
    context.fillStyle = "#f1a65a";
    context.fillRect(px + 18, py + 17, 12, 8);
    context.fillStyle = "#5aa9e6";
    context.fillRect(px + 13, py + 25, 22, 13);
    context.fillStyle = "#e9f5ff";
    context.fillRect(px + 31, py + 25, 4, 14);
    drawWalkingLegs(context, px, py, frame);
  }

  function drawPlayerDown(context, px, py, frame) {
    context.fillStyle = "#ffd166";
    context.fillRect(px + 15, py + 8, 18, 14);
    context.fillStyle = "#f1a65a";
    context.fillRect(px + 18, py + 13, 12, 12);
    context.fillStyle = "#0d1020";
    context.fillRect(px + 19, py + 16, 3, 3);
    context.fillRect(px + 27, py + 16, 3, 3);
    context.fillStyle = "#5aa9e6";
    context.fillRect(px + 13, py + 25, 22, 13);
    context.fillStyle = "#e9f5ff";
    context.fillRect(px + 31, py + 25, 4, 14);
    drawWalkingLegs(context, px, py, frame);
  }

  function drawPlayerLeft(context, px, py, frame) {
    context.fillStyle = "#ffd166";
    context.fillRect(px + 13, py + 8, 18, 14);
    context.fillStyle = "#f1a65a";
    context.fillRect(px + 14, py + 13, 12, 12);
    context.fillStyle = "#0d1020";
    context.fillRect(px + 15, py + 16, 3, 3);
    context.fillStyle = "#5aa9e6";
    context.fillRect(px + 14, py + 25, 21, 13);
    context.fillStyle = "#e9f5ff";
    context.fillRect(px + 8, py + 27, 12, 4);
    context.fillRect(px + 8, py + 23, 4, 12);
    drawWalkingLegs(context, px, py, frame);
  }

  function drawPlayerRight(context, px, py, frame) {
    context.fillStyle = "#ffd166";
    context.fillRect(px + 17, py + 8, 18, 14);
    context.fillStyle = "#f1a65a";
    context.fillRect(px + 22, py + 13, 12, 12);
    context.fillStyle = "#0d1020";
    context.fillRect(px + 30, py + 16, 3, 3);
    context.fillStyle = "#5aa9e6";
    context.fillRect(px + 13, py + 25, 21, 13);
    context.fillStyle = "#e9f5ff";
    context.fillRect(px + 28, py + 27, 12, 4);
    context.fillRect(px + 36, py + 23, 4, 12);
    drawWalkingLegs(context, px, py, frame);
  }

  function drawWalkingLegs(context, px, py, frame) {
    context.fillStyle = "#367fba";
    if (frame === 0) {
      context.fillRect(px + 15, py + 37, 7, 5);
      context.fillRect(px + 27, py + 37, 7, 3);
    } else {
      context.fillRect(px + 15, py + 37, 7, 3);
      context.fillRect(px + 27, py + 37, 7, 5);
    }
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

  function drawLargeMonsterPlaceholder(context, entity) {
    const footprintWidth = entity.width * tileSize;
    const footprintHeight = entity.height * tileSize;
    const px = entity.x * tileSize;
    const py = entity.y * tileSize;
    const coreX = px + Math.floor((footprintWidth - tileSize) / 2);
    const coreY = py + Math.floor((footprintHeight - tileSize) / 2);

    context.strokeStyle = "#c08cff";
    context.lineWidth = 4;
    context.strokeRect(px + 4, py + 4, footprintWidth - 8, footprintHeight - 8);
    context.fillStyle = "#7550a8";
    context.fillRect(coreX + 8, coreY + 8, 32, 32);
    context.fillStyle = "#f2d8ff";
    context.fillRect(coreX + 14, coreY + 18, 6, 5);
    context.fillRect(coreX + 28, coreY + 18, 6, 5);
  }

  function drawEntity(context, entity) {
    if (entity.legacyEnemyCode && entity.width === 1 && entity.height === 1) {
      const spriteAsset = {
        [TILE.ENEMY_MOSS_CRAWLER]: ASSET.MOSS_CRAWLER_IDLE_A,
        [TILE.ENEMY_EMBER_HORN]: ASSET.SKELETON_NORMAL_IDLE_A
      }[entity.legacyEnemyCode];

      if (spriteAsset) {
        const image = PixelTower.assets.getImage(spriteAsset);
        if (image) {
          context.imageSmoothingEnabled = false;
          context.drawImage(
            image,
            entity.x * tileSize,
            entity.y * tileSize
          );
          return;
        }
      }

      drawEnemy(
        context,
        entity.x * tileSize,
        entity.y * tileSize,
        entity.legacyEnemyCode
      );
      return;
    }

    drawLargeMonsterPlaceholder(context, entity);
  }

  function drawEntities(context, floor) {
    const floorEntities = floor.entities || [];
    floorEntities.forEach((entity) => drawEntity(context, entity));
    return floorEntities.length;
  }

  return { draw, drawEntity, drawEntities };
})();
