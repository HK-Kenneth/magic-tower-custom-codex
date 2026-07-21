"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.interactions = (() => {
  const { TILE } = PixelTower;

  function tryOpenDoor({ player, world, floorIndex, x, y }) {
    if (player.yellowKeys === 0) {
      return { opened: false, message: "The yellow door needs a yellow key." };
    }

    player.yellowKeys -= 1;
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return { opened: true, message: "You used a yellow key." };
  }

  function collectItem({ tile, player, world, floorIndex, x, y }) {
    const effects = {
      [TILE.YELLOW_KEY]: () => { player.yellowKeys += 1; return "You found a yellow key."; },
      [TILE.RED_CRYSTAL]: () => { player.attack += 3; return "Red crystal: attack increased by 3."; },
      [TILE.BLUE_CRYSTAL]: () => { player.defence += 3; return "Blue crystal: defence increased by 3."; },
      [TILE.POTION]: () => { player.hp += 30; return "Small potion: restored 30 HP."; }
    };

    if (!effects[tile]) return null;
    const message = effects[tile]();
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return message;
  }

  function getFloorTransition({ tile, world, floorIndex }) {
    if (tile === TILE.UPSTAIRS) {
      if (floorIndex === world.length - 1) return { complete: true };
      const destinationFloor = floorIndex + 1;
      const arrival = PixelTower.map.findTile(world, destinationFloor, TILE.DOWNSTAIRS);
      return {
        floorIndex: destinationFloor,
        x: arrival.x,
        y: arrival.y,
        message: `You climb to Floor ${destinationFloor + 1}: ${world[destinationFloor].name}.`
      };
    }

    if (tile === TILE.DOWNSTAIRS && floorIndex > 0) {
      const destinationFloor = floorIndex - 1;
      const arrival = PixelTower.map.findTile(world, destinationFloor, TILE.UPSTAIRS);
      return {
        floorIndex: destinationFloor,
        x: arrival.x,
        y: arrival.y,
        message: `You return to Floor ${destinationFloor + 1}: ${world[destinationFloor].name}.`
      };
    }

    return null;
  }

  return { tryOpenDoor, collectItem, getFloorTransition };
})();
