"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.interactions = (() => {
  function tryOpenDoor({ player, world, floorIndex, x, y }) {
    if (player.yellowKeys === 0) {
      return { opened: false, message: "The yellow door needs a yellow key." };
    }

    player.yellowKeys -= 1;
    PixelTower.map.setTile(world, floorIndex, x, y, ".");
    return { opened: true, message: "You used a yellow key." };
  }

  function collectItem({ tile, player, world, floorIndex, x, y }) {
    const effects = {
      K: () => { player.yellowKeys += 1; return "You found a yellow key."; },
      R: () => { player.attack += 3; return "Red crystal: attack increased by 3."; },
      B: () => { player.defence += 3; return "Blue crystal: defence increased by 3."; },
      p: () => { player.hp += 30; return "Small potion: restored 30 HP."; }
    };

    if (!effects[tile]) return null;
    const message = effects[tile]();
    PixelTower.map.setTile(world, floorIndex, x, y, ".");
    return message;
  }

  function getFloorTransition({ tile, world, floorIndex }) {
    if (tile === "U") {
      if (floorIndex === world.length - 1) return { complete: true };
      const destinationFloor = floorIndex + 1;
      const arrival = PixelTower.map.findTile(world, destinationFloor, "D");
      return {
        floorIndex: destinationFloor,
        x: arrival.x,
        y: arrival.y,
        message: `You climb to Floor ${destinationFloor + 1}: ${world[destinationFloor].name}.`
      };
    }

    if (tile === "D" && floorIndex > 0) {
      const destinationFloor = floorIndex - 1;
      const arrival = PixelTower.map.findTile(world, destinationFloor, "U");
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
