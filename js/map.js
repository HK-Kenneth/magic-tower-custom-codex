"use strict";

window.PixelTower = window.PixelTower || {};

// Editable 12x12 floor data.
// # wall, . floor, U upstairs, D downstairs, K key, Y door,
// R red crystal, B blue crystal, p potion, 1/2/3 enemies.
PixelTower.floorDefinitions = [
  {
    name: "Mossy Gate",
    tiles: [
      "############",
      "#..........#",
      "#.###.####.#",
      "#...#....#.#",
      "###.Y.##.#.#",
      "#...#R.#...#",
      "#.###..###.#",
      "#..1.......#",
      "#.#####.##.#",
      "#.....B..p.#",
      "#K.###....U#",
      "############"
    ]
  },
  {
    name: "Amber Halls",
    tiles: [
      "############",
      "#U...#....2#",
      "#.##.#.###.#",
      "#..K.#.....#",
      "##.###.###.#",
      "#..Y...B...#",
      "#.####.###.#",
      "#....1.....#",
      "#.##...###.#",
      "#R....#..p.#",
      "#....3....D#",
      "############"
    ]
  },
  {
    name: "Starlit Crown",
    tiles: [
      "############",
      "#D.....#...#",
      "#.###..#.K.#",
      "#...2..#...#",
      "###.##.###.#",
      "#R..Y......#",
      "#.####.###.#",
      "#...1...B..#",
      "#.##.###.#.#",
      "#....3..p..#",
      "#.#####...U#",
      "############"
    ]
  }
];

PixelTower.map = {
  width: 12,
  height: 12,

  createWorld() {
    return PixelTower.floorDefinitions.map((floor) => ({
      name: floor.name,
      tiles: floor.tiles.map((row) => row.split(""))
    }));
  },

  tileAt(world, floorIndex, x, y) {
    return world[floorIndex]?.tiles[y]?.[x] ?? "#";
  },

  setTile(world, floorIndex, x, y, tile) {
    world[floorIndex].tiles[y][x] = tile;
  },

  findTile(world, floorIndex, tile) {
    const rows = world[floorIndex].tiles;
    for (let y = 0; y < rows.length; y += 1) {
      const x = rows[y].indexOf(tile);
      if (x !== -1) return { x, y };
    }
    return null;
  }
};
