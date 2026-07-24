"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.TILE_SIZE = 48;

PixelTower.TILE = Object.freeze({
  WALL: "#",
  FLOOR: ".",
  LAVA: "L",
  YELLOW_KEY: "K",
  YELLOW_DOOR: "Y",
  RED_KEY: "Q",
  BLUE_KEY: "W",
  RED_DOOR: "E",
  BLUE_DOOR: "T",
  RED_CRYSTAL: "R",
  BLUE_CRYSTAL: "B",
  POTION: "p",
  RED_POTION: "r",
  BLUE_POTION: "b",
  IRON_SWORD: "s",
  IRON_SHIELD: "h",
  GATE: "G",
  EXP_SHOP: "e",
  COIN_SHOP: "c",
  ADVANCED_COIN_SHOP: "a",
  UPSTAIRS: "U",
  DOWNSTAIRS: "D",
  ENEMY_MOSS_CRAWLER: "1",
  ENEMY_EMBER_HORN: "2",
  ENEMY_VOID_SENTINEL: "3"
});

PixelTower.ENEMY_TILES = Object.freeze([
  PixelTower.TILE.ENEMY_MOSS_CRAWLER,
  PixelTower.TILE.ENEMY_EMBER_HORN,
  PixelTower.TILE.ENEMY_VOID_SENTINEL
]);

PixelTower.BLOCKED_TILES = Object.freeze([
  PixelTower.TILE.WALL,
  PixelTower.TILE.LAVA
]);

// Editable 13x13 floor data tile legend:
// # WALL                 . FLOOR                 L LAVA
// K YELLOW_KEY
// Y YELLOW_DOOR          R RED_CRYSTAL           B BLUE_CRYSTAL
// p POTION               U UPSTAIRS              D DOWNSTAIRS
// 1 ENEMY_MOSS_CRAWLER   2 ENEMY_EMBER_HORN      3 ENEMY_VOID_SENTINEL
// r RED_POTION           b BLUE_POTION           s IRON_SWORD
// h IRON_SHIELD          G GATE
// e EXP_SHOP             c COIN_SHOP             a ADVANCED_COIN_SHOP
// Q RED_KEY              W BLUE_KEY              E RED_DOOR
// T BLUE_DOOR
PixelTower.floorDefinitions = [
  {
    name: "Mossy Gate",
    tiles: [
      "#############",
      "#..r....e...#",
      "#.###.#L##..#",
      "#.s.#....#..#",
      "###.Y.##.#..#",
      "#...#R.#....#",
      "#.###..###..#",
      "#..1...G....#",
      "#.#####.##..#",
      "#.....B..p..#",
      "#K.###......#",
      "#..........U#",
      "#############"
    ]
  },
  {
    name: "Amber Halls",
    tiles: [
      "#############",
      "#U..c#....2.#",
      "#.##.#.###..#",
      "#..K.#..h...#",
      "##.###.###..#",
      "#..Y...B....#",
      "#.####.###..#",
      "#....1..G...#",
      "#.##...###..#",
      "#R.b..#..p..#",
      "#....3......#",
      "#..........D#",
      "#############"
    ]
  },
  {
    name: "Starlit Crown",
    tiles: [
      "#############",
      "#D..r..#....#",
      "#.###..#.K..#",
      "#...2..#....#",
      "###.##.###..#",
      "#R..Y...G...#",
      "#.####.###..#",
      "#...1...B...#",
      "#.##.###.#..#",
      "#....3..p.a.#",
      "#.#####.....#",
      "#..........U#",
      "#############"
    ]
  },
  {
    name: "Crimson Annex",
    tiles: [
      "#############",
      "#U..........#",
      "#L#.#######L#",
      "#L#1111111#L#",
      "#L#1111111#L#",
      "#L#1111111#L#",
      "#L#######.#L#",
      "#...........#",
      "#..1.LL.....#",
      "#....LL.....#",
      "#....LLLL...#",
      "#......LL..D#",
      "#############"
    ]
  },
  {
    name: "Azure Gallery",
    tiles: [
      "#############",
      "#D..........#",
      "#...######..#",
      "#...#....#W.#",
      "#...T..b.#..#",
      "#...#....#..#",
      "#...######..#",
      "#...........#",
      "#.......2...#",
      "#.LLLLLLLLLL#",
      "#.LLLLLLLLLL#",
      "#..........U#",
      "#############"
    ]
  },
  {
    name: "Twin Lock",
    tiles: [
      "#############",
      "#U....#.....#",
      "#QQWW.#.....#",
      "#.###.#.##..#",
      "#.....#.....#",
      "###.E...T.#.#",
      "#.....#.....#",
      "#.###.#.##..#",
      "#..R..#..B..#",
      "#....3......#",
      "#...........#",
      "#..........D#",
      "#############"
    ]
  },
  {
    name: "Echo Rampart",
    tiles: [
      "#############",
      "#D..........#",
      "#.######....#",
      "#...........#",
      "#...####....#",
      "#...#..#....#",
      "#...#..#R...#",
      "#...####....#",
      "#......1....#",
      "#.###.......#",
      "#...........#",
      "#..........U#",
      "#############"
    ]
  },
  {
    name: "Quiet Archive",
    tiles: [
      "#############",
      "#U..........#",
      "#...######..#",
      "#...........#",
      "#..####.....#",
      "#..#..#.....#",
      "#..#..#..B..#",
      "#..####.....#",
      "#...2.......#",
      "#......####.#",
      "#.........#.#",
      "#.........#D#",
      "#############"
    ]
  },
  {
    name: "Prism Walk",
    tiles: [
      "#############",
      "#D....Q.L...#",
      "#.######L.L.#",
      "#.......L.L.#",
      "#..E.r..L.L.#",
      "#.......L.L.#",
      "#..#####L.L.#",
      "#.......L.L.#",
      "#....3..L.L.#",
      "#..W...TLbL.#",
      "#.......L.L.#",
      "#.........LU#",
      "#############"
    ]
  },
  {
    name: "Summit Approach",
    tiles: [
      "#############",
      "#U..........#",
      "#.###.####..#",
      "#...#.......#",
      "#...#.1.....#",
      "#...###.....#",
      "#...........#",
      "#.####.###..#",
      "#.....2.....#",
      "#..R....B...#",
      "#...........#",
      "#..........D#",
      "#############"
    ]
  }
];

PixelTower.map = {
  width: 13,
  height: 13,

  createWorld() {
    return PixelTower.floorDefinitions.map((floor, floorIndex) => {
      const runtimeFloor = {
        name: floor.name,
        tiles: floor.tiles.map((row) => row.split("")),
        entities: []
      };
      const placements = [...(floor.entities || [])];
      let legacyEntityIndex = 0;

      runtimeFloor.tiles.forEach((row, y) => {
        row.forEach((tile, x) => {
          if (!PixelTower.ENEMY_TILES.includes(tile)) return;
          row[x] = PixelTower.TILE.FLOOR;
          placements.push({
            id: `floor-${floorIndex + 1}-legacy-monster-${legacyEntityIndex + 1}`,
            legacyEnemyCode: tile,
            x,
            y
          });
          legacyEntityIndex += 1;
        });
      });

      return PixelTower.entities.initializeFloorEntities(runtimeFloor, placements);
    });
  },

  tileAt(world, floorIndex, x, y) {
    return world[floorIndex]?.tiles[y]?.[x] ?? PixelTower.TILE.WALL;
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
