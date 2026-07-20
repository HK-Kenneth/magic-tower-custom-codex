"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.createPlayer = function createPlayer() {
  return {
    x: 1,
    y: 1,
    hp: 100,
    attack: 18,
    defence: 8,
    gold: 0
  };
};

PixelTower.createEnemy = function createEnemy() {
  return {
    x: 3,
    y: 8,
    hp: 45,
    attack: 13,
    defence: 6,
    gold: 15,
    alive: true
  };
};
