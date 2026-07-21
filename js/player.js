"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.createPlayer = function createPlayer() {
  return {
    x: 1,
    y: 1,
    hp: 100,
    attack: 18,
    defence: 8,
    gold: 0,
    yellowKeys: 0,
    redKeys: 0,
    blueKeys: 0,
    level: 1,
    exp: 0,
    direction: "down",
    walkFrame: 0
  };
};

PixelTower.levelUp = function levelUp(player, levels = 1) {
  if (!Number.isFinite(levels) || levels <= 0) return 0;

  const gainedLevels = Math.floor(levels);
  player.level += gainedLevels;
  player.hp += 1000 * gainedLevels;
  player.attack += 7 * gainedLevels;
  player.defence += 7 * gainedLevels;
  return gainedLevels;
};

PixelTower.enemyTypes = {
  [PixelTower.TILE.ENEMY_MOSS_CRAWLER]: {
    name: "Moss Crawler", hp: 45, attack: 13, defence: 6, gold: 15, exp: 20
  },
  [PixelTower.TILE.ENEMY_EMBER_HORN]: {
    name: "Ember Horn", hp: 70, attack: 20, defence: 10, gold: 28, exp: 35
  },
  [PixelTower.TILE.ENEMY_VOID_SENTINEL]: {
    name: "Void Sentinel", hp: 110, attack: 26, defence: 15, gold: 50, exp: 60
  }
};

PixelTower.createEnemy = function createEnemy(type, x, y) {
  return {
    ...PixelTower.enemyTypes[type],
    type,
    x,
    y,
    alive: true
  };
};
