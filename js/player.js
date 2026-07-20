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
    yellowKeys: 0
  };
};

PixelTower.enemyTypes = {
  "1": { name: "Moss Crawler", hp: 45, attack: 13, defence: 6, gold: 15 },
  "2": { name: "Ember Horn", hp: 70, attack: 20, defence: 10, gold: 28 },
  "3": { name: "Void Sentinel", hp: 110, attack: 26, defence: 15, gold: 50 }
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
