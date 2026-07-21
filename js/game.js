"use strict";

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const { map, renderer, interactions, shops, ui, input, TILE, ENEMY_TILES, BLOCKED_TILES } = PixelTower;
const itemAndDoorTiles = [
  TILE.YELLOW_KEY,
  TILE.RED_KEY,
  TILE.BLUE_KEY,
  TILE.RED_CRYSTAL,
  TILE.BLUE_CRYSTAL,
  TILE.POTION,
  TILE.RED_POTION,
  TILE.BLUE_POTION,
  TILE.IRON_SWORD,
  TILE.IRON_SHIELD,
  TILE.YELLOW_DOOR,
  TILE.RED_DOOR,
  TILE.BLUE_DOOR,
  TILE.GATE
];

let player;
let world;
let currentFloor;
let gameState;
let activeShop;

function resetGame() {
  player = PixelTower.createPlayer();
  world = map.createWorld();
  currentFloor = 0;
  gameState = "playing";
  activeShop = null;
  ui.hideOverlay();
  ui.hideShop();
  ui.setMessage("Climb the tower and gather what you need.");
  updateView();
}

function updateView() {
  ui.updateHud(player, currentFloor + 1);
  renderer.draw(context, { world, floorIndex: currentFloor, player });
}

function movePlayer(dx, dy) {
  if (gameState !== "playing") return;

  player.direction = getMovementDirection(dx, dy);
  const targetX = player.x + dx;
  const targetY = player.y + dy;
  const tile = map.tileAt(world, currentFloor, targetX, targetY);

  if (BLOCKED_TILES.includes(tile)) {
    ui.setMessage(tile === TILE.LAVA ? "The lava blocks your path." : "The stone wall blocks your path.");
    updateView();
    return;
  }

  if (interactions.isDoor(tile)) {
    const door = interactions.tryOpenDoor({
      tile, player, world, floorIndex: currentFloor, x: targetX, y: targetY
    });
    ui.setMessage(door.message);
    if (!door.opened) {
      updateView();
      return;
    }
  }

  const shop = shops.getDefinition(tile);
  if (shop) {
    openShop(shop);
    return;
  }

  if (tile === TILE.GATE) {
    ui.setMessage(interactions.openGate({
      world, floorIndex: currentFloor, x: targetX, y: targetY
    }));
  }

  if (ENEMY_TILES.includes(tile) && !fightEnemy(tile, targetX, targetY)) {
    if (gameState === "playing") updateView();
    return;
  }

  player.x = targetX;
  player.y = targetY;
  player.walkFrame = player.walkFrame === 0 ? 1 : 0;

  const itemMessage = interactions.collectItem({
    tile, player, world, floorIndex: currentFloor, x: targetX, y: targetY
  });
  if (itemMessage) ui.setMessage(itemMessage);

  const transition = interactions.getFloorTransition({ tile, world, floorIndex: currentFloor });
  if (transition?.complete) {
    finishTower();
  } else if (transition) {
    currentFloor = transition.floorIndex;
    player.x = transition.x;
    player.y = transition.y;
    ui.setMessage(transition.message);
  } else if (!ENEMY_TILES.includes(tile) && !itemAndDoorTiles.includes(tile)) {
    ui.setMessage(`${world[currentFloor].name} is quiet...`);
  }

  updateView();
}

function getMovementDirection(dx, dy) {
  if (dy < 0) return "up";
  if (dy > 0) return "down";
  if (dx < 0) return "left";
  return "right";
}

function openShop(shop) {
  gameState = "shopping";
  activeShop = shop;
  renderer.draw(context, { world, floorIndex: currentFloor, player });
  ui.showShop(shop, player[shop.currency]);
}

function closeShop() {
  if (gameState !== "shopping") return false;

  gameState = "playing";
  activeShop = null;
  ui.hideShop();
  return true;
}

function purchaseFromShop(optionId) {
  if (gameState !== "shopping" || !activeShop) return;

  const result = shops.purchase(player, activeShop, optionId);
  ui.setShopFeedback(result.message, result.type);
  if (!result.success) return;

  ui.updateHud(player, currentFloor + 1);
  ui.updateShopCurrency(player[activeShop.currency]);
}

function fightEnemy(type, x, y) {
  const enemy = PixelTower.createEnemy(type, x, y);
  const combat = PixelTower.resolveCombat(player, enemy);
  ui.setMessage(`${enemy.name}: ${combat.message}`);
  ui.updateHud(player, currentFloor + 1);

  if (combat.outcome === "defeat") {
    renderer.draw(context, { world, floorIndex: currentFloor, player });
    endGame("Game Over", ui.getMessage());
    return false;
  }
  if (combat.outcome === "blocked") return false;

  player.exp += enemy.exp;
  ui.setMessage(`${ui.getMessage()} Earned ${enemy.exp} EXP.`);
  map.setTile(world, currentFloor, x, y, TILE.FLOOR);
  return true;
}

function finishTower() {
  gameState = "complete";
  updateView();
  endGame("Tower Complete!", "You reached the starlit summit of Pixel Tower.");
}

function endGame(title, text) {
  gameState = title === "Game Over" ? "gameover" : "complete";
  ui.showOverlay(title, text);
}

input.bindMovement(movePlayer);
input.bindEscape(closeShop);
ui.bindRestart(resetGame);
ui.bindShopPurchase(purchaseFromShop);
ui.bindShopClose(closeShop);
resetGame();
