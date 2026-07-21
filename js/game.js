"use strict";

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const { map } = PixelTower;
const enemyTiles = new Set(["1", "2", "3"]);

let player;
let world;
let currentFloor;
let gameState;

const hud = {
  hp: document.querySelector("#hp"),
  attack: document.querySelector("#attack"),
  defence: document.querySelector("#defence"),
  gold: document.querySelector("#gold"),
  keys: document.querySelector("#keys"),
  floor: document.querySelector("#floor")
};
const message = document.querySelector("#message");
const overlay = document.querySelector("#overlay");
const overlayTitle = document.querySelector("#overlay-title");
const overlayMessage = document.querySelector("#overlay-message");
const restartButton = document.querySelector("#restart");

function resetGame() {
  player = PixelTower.createPlayer();
  world = map.createWorld();
  currentFloor = 0;
  gameState = "playing";
  overlay.hidden = true;
  message.textContent = "Climb the tower and gather what you need.";
  updateHud();
  PixelTower.renderer.draw(context, { world, floorIndex: currentFloor, player });
}

function updateHud() {
  hud.hp.textContent = player.hp;
  hud.attack.textContent = player.attack;
  hud.defence.textContent = player.defence;
  hud.gold.textContent = player.gold;
  hud.keys.textContent = player.yellowKeys;
  hud.floor.textContent = currentFloor + 1;
}

function movePlayer(dx, dy) {
  if (gameState !== "playing") return;

  const targetX = player.x + dx;
  const targetY = player.y + dy;
  const tile = map.tileAt(world, currentFloor, targetX, targetY);

  if (tile === "#") {
    message.textContent = "The stone wall blocks your path.";
    return;
  }

  if (tile === "Y" && !openDoor(targetX, targetY)) return;
  if (enemyTiles.has(tile) && !fightEnemy(tile, targetX, targetY)) return;

  player.x = targetX;
  player.y = targetY;
  collectItem(tile, targetX, targetY);

  if (tile === "U") {
    travelUp();
  } else if (tile === "D") {
    travelDown();
  } else if (!enemyTiles.has(tile) && !["K", "R", "B", "p", "Y"].includes(tile)) {
    message.textContent = `${world[currentFloor].name} is quiet...`;
  }

  updateHud();
  PixelTower.renderer.draw(context, { world, floorIndex: currentFloor, player });
}

function openDoor(x, y) {
  if (player.yellowKeys === 0) {
    message.textContent = "The yellow door needs a yellow key.";
    return false;
  }
  player.yellowKeys -= 1;
  map.setTile(world, currentFloor, x, y, ".");
  message.textContent = "You used a yellow key.";
  return true;
}

function collectItem(tile, x, y) {
  const effects = {
    K: () => { player.yellowKeys += 1; return "You found a yellow key."; },
    R: () => { player.attack += 3; return "Red crystal: attack increased by 3."; },
    B: () => { player.defence += 3; return "Blue crystal: defence increased by 3."; },
    p: () => { player.hp += 30; return "Small potion: restored 30 HP."; }
  };

  if (!effects[tile]) return;
  message.textContent = effects[tile]();
  map.setTile(world, currentFloor, x, y, ".");
}

function fightEnemy(type, x, y) {
  const enemy = PixelTower.createEnemy(type, x, y);
  const combat = PixelTower.resolveCombat(player, enemy);
  message.textContent = `${enemy.name}: ${combat.message}`;
  updateHud();

  if (combat.outcome === "defeat") {
    PixelTower.renderer.draw(context, { world, floorIndex: currentFloor, player });
    endGame("Game Over", message.textContent);
    return false;
  }
  if (combat.outcome === "blocked") return false;

  map.setTile(world, currentFloor, x, y, ".");
  return true;
}

function travelUp() {
  if (currentFloor === world.length - 1) {
    finishTower();
    return;
  }
  currentFloor += 1;
  const arrival = map.findTile(world, currentFloor, "D");
  player.x = arrival.x;
  player.y = arrival.y;
  message.textContent = `You climb to Floor ${currentFloor + 1}: ${world[currentFloor].name}.`;
}

function travelDown() {
  if (currentFloor === 0) return;
  currentFloor -= 1;
  const arrival = map.findTile(world, currentFloor, "U");
  player.x = arrival.x;
  player.y = arrival.y;
  message.textContent = `You return to Floor ${currentFloor + 1}: ${world[currentFloor].name}.`;
}

function finishTower() {
  gameState = "complete";
  updateHud();
  PixelTower.renderer.draw(context, { world, floorIndex: currentFloor, player });
  endGame("Tower Complete!", "You reached the starlit summit of Pixel Tower.");
}

function endGame(title, text) {
  gameState = title === "Game Over" ? "gameover" : "complete";
  overlayTitle.textContent = title;
  overlayMessage.textContent = text;
  overlay.hidden = false;
  restartButton.focus();
}

const movementKeys = {
  ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
  ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
  ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
};

window.addEventListener("keydown", (event) => {
  const movement = movementKeys[event.key];
  if (!movement) return;
  event.preventDefault();
  movePlayer(...movement);
});

restartButton.addEventListener("click", resetGame);
resetGame();
