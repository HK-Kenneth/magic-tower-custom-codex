"use strict";

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const tileSize = 48;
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
  draw();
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
  draw();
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
    draw();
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
  draw();
  endGame("Tower Complete!", "You reached the starlit summit of Pixel Tower.");
}

function endGame(title, text) {
  gameState = title === "Game Over" ? "gameover" : "complete";
  overlayTitle.textContent = title;
  overlayMessage.textContent = text;
  overlay.hidden = false;
  restartButton.focus();
}

function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < map.height; y += 1) {
    for (let x = 0; x < map.width; x += 1) {
      drawTile(x, y, map.tileAt(world, currentFloor, x, y));
    }
  }
  drawPlayer(player.x, player.y);
}

function drawTile(x, y, tile) {
  const px = x * tileSize;
  const py = y * tileSize;

  if (tile === "#") {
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

  if (tile === "U" || tile === "D") drawStaircase(px, py, tile === "U");
  if (tile === "K") drawKey(px, py);
  if (tile === "Y") drawDoor(px, py);
  if (tile === "R" || tile === "B") drawCrystal(px, py, tile);
  if (tile === "p") drawPotion(px, py);
  if (enemyTiles.has(tile)) drawEnemy(px, py, tile);
}

function drawStaircase(px, py, pointsUp) {
  context.fillStyle = "#101224";
  context.fillRect(px + 8, py + 6, 32, 36);
  context.fillStyle = pointsUp ? "#8ce8d8" : "#7381c6";
  for (let step = 0; step < 4; step += 1) {
    const y = pointsUp ? py + 32 - step * 7 : py + 11 + step * 7;
    context.fillRect(px + 10 + step * 4, y, 26 - step * 4, 5);
  }
}

function drawKey(px, py) {
  context.fillStyle = "#ffd166";
  context.fillRect(px + 11, py + 12, 16, 16);
  context.fillStyle = "#171a30";
  context.fillRect(px + 16, py + 17, 6, 6);
  context.fillStyle = "#ffd166";
  context.fillRect(px + 24, py + 19, 14, 6);
  context.fillRect(px + 33, py + 24, 5, 7);
}

function drawDoor(px, py) {
  context.fillStyle = "#9b671f";
  context.fillRect(px + 8, py + 5, 32, 40);
  context.fillStyle = "#e7af3d";
  context.fillRect(px + 12, py + 9, 24, 32);
  context.fillStyle = "#fff0a6";
  context.fillRect(px + 29, py + 25, 4, 4);
}

function drawCrystal(px, py, type) {
  context.fillStyle = type === "R" ? "#ff5c6c" : "#55a7ff";
  context.beginPath();
  context.moveTo(px + 24, py + 7);
  context.lineTo(px + 37, py + 20);
  context.lineTo(px + 30, py + 40);
  context.lineTo(px + 18, py + 40);
  context.lineTo(px + 11, py + 20);
  context.closePath();
  context.fill();
}

function drawPotion(px, py) {
  context.fillStyle = "#d9e2ff";
  context.fillRect(px + 19, py + 9, 10, 8);
  context.fillStyle = "#e85f82";
  context.fillRect(px + 13, py + 18, 22, 23);
  context.fillStyle = "#ff9aad";
  context.fillRect(px + 17, py + 22, 6, 13);
}

function drawPlayer(x, y) {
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

function drawEnemy(px, py, type) {
  const colours = {
    "1": ["#5ca65c", "#9ad66f"],
    "2": ["#b65a3c", "#ff9b54"],
    "3": ["#7550a8", "#c08cff"]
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
