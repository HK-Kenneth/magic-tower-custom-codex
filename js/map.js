"use strict";

window.PixelTower = window.PixelTower || {};

// # = wall, . = floor, P = player, E = enemy, S = staircase
PixelTower.map = {
  width: 12,
  height: 12,
  floor: 1,
  tiles: [
    "############",
    "#P...#.....#",
    "#.##.#.###.#",
    "#....#...#.#",
    "####.###.#.#",
    "#......#.#.#",
    "#.####.#.#.#",
    "#.#..#...#.#",
    "#.#E.#####.#",
    "#.#........#",
    "#........#S#",
    "############"
  ],

  tileAt(x, y) {
    return this.tiles[y]?.[x] ?? "#";
  }
};
