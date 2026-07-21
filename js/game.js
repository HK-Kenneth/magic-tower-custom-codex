"use strict";

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const { map, renderer, interactions, ui, input, TILE, ENEMY_TILES } = PixelTower;
const itemAndDoorTiles = [
  TILE.YELLOW_KEY,
  TILE.RED_CRYSTAL,
  TILE.BLUE_CRYSTAL,
  TILE.POTION,
  TILE.RED_POTION,
  TILE.BLUE_POTION,
  TILE.IRON_SWORD,
  TILE.IRON_SHIELD,
  TILE.YELLOW_DOOR,
  TILE.GATE
];

let player;
let world;
let currentFloor;
let gameState;

function resetGame() {
  player = PixelTower.createPlayer();
  world = map.createWorld();
  currentFloor = 0;
  gameState = "playing";
  ui.hideOverlay();
  ui.setMessage("Climb the tower and gather what you need.");
  updateView();
}

function updateView() {
  ui.updateHud(player, currentFloor + 1);
  renderer.draw(context, { world, floorIndex: currentFloor, player });
}

function movePlayer(dx, dy) {
  if (gameState !== "playing") return;

  const targetX = player.x + dx;
  const targetY = player.y + dy;
  const tile = map.tileAt(world, currentFloor, targetX, targetY);

  if (tile === TILE.WALL) {
    ui.setMessage("The stone wall blocks your path.");
    return;
  }

  if (tile === TILE.YELLOW_DOOR) {
    const door = interactions.tryOpenDoor({
      player, world, floorIndex: currentFloor, x: targetX, y: targetY
    });
    ui.setMessage(door.message);
    if (!door.opened) return;
  }

  if (tile === TILE.GATE) {
    ui.setMessage(interactions.openGate({
      world, floorIndex: currentFloor, x: targetX, y: targetY
    }));
  }

  if (ENEMY_TILES.includes(tile) && !fightEnemy(tile, targetX, targetY)) return;

  player.x = targetX;
  player.y = targetY;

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
ui.bindRestart(resetGame);
resetGame();
