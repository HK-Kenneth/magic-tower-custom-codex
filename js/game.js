"use strict";

const canvas = document.querySelector("#game");
const context = canvas.getContext("2d");
const tileSize = 48;
const { map } = PixelTower;

let player;
let enemy;
let gameState;

const hud = {
  hp: document.querySelector("#hp"),
  attack: document.querySelector("#attack"),
  defence: document.querySelector("#defence"),
  gold: document.querySelector("#gold"),
  floor: document.querySelector("#floor")
};
const message = document.querySelector("#message");
const overlay = document.querySelector("#overlay");
const overlayTitle = document.querySelector("#overlay-title");
const overlayMessage = document.querySelector("#overlay-message");
const restartButton = document.querySelector("#restart");

function resetGame() {
  player = PixelTower.createPlayer();
  enemy = PixelTower.createEnemy();
  gameState = "playing";
  overlay.hidden = true;
  message.textContent = "Find the staircase. The guardian is optional.";
  updateHud();
  draw();
}

function updateHud() {
  hud.hp.textContent = player.hp;
  hud.attack.textContent = player.attack;
  hud.defence.textContent = player.defence;
  hud.gold.textContent = player.gold;
  hud.floor.textContent = map.floor;
}

function movePlayer(dx, dy) {
  if (gameState !== "playing") return;

  const targetX = player.x + dx;
  const targetY = player.y + dy;

  if (map.tileAt(targetX, targetY) === "#") {
    message.textContent = "The stone wall blocks your path.";
    return;
  }

  if (enemy.alive && targetX === enemy.x && targetY === enemy.y) {
    const combat = PixelTower.resolveCombat(player, enemy);
    message.textContent = combat.message;
    updateHud();

    if (combat.outcome === "defeat") {
      draw();
      endGame("Game Over", combat.message);
      return;
    }
    if (combat.outcome === "blocked") return;
  }

  player.x = targetX;
  player.y = targetY;

  if (map.tileAt(targetX, targetY) === "S") {
    finishLevel();
  } else if (!enemy.alive && targetX === enemy.x && targetY === enemy.y) {
    message.textContent = "The guardian fell. The path is clear.";
  } else {
    message.textContent = "The tower waits in silence...";
  }

  updateHud();
  draw();
}

function finishLevel() {
  gameState = "complete";
  updateHud();
  draw();
  endGame("Floor Complete!", "You found the moonlit stairway and escaped the first floor.");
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
      drawTile(x, y, map.tileAt(x, y));
    }
  }
  if (enemy.alive) drawEnemy(enemy.x, enemy.y);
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
  if (tile === "S") drawStaircase(px, py);
}

function drawStaircase(px, py) {
  context.fillStyle = "#101224";
  context.fillRect(px + 8, py + 6, 32, 36);
  context.fillStyle = "#8ce8d8";
  for (let step = 0; step < 4; step += 1) {
    context.fillRect(px + 10 + step * 4, py + 32 - step * 7, 26 - step * 4, 5);
  }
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

function drawEnemy(x, y) {
  const px = x * tileSize;
  const py = y * tileSize;
  context.fillStyle = "#a44a6f";
  context.fillRect(px + 10, py + 15, 28, 25);
  context.fillRect(px + 14, py + 9, 6, 8);
  context.fillRect(px + 28, py + 9, 6, 8);
  context.fillStyle = "#ff6b6b";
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
