"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.interactions = (() => {
  const { TILE } = PixelTower;
  const itemEffects = Object.freeze({
    [TILE.YELLOW_KEY]: {
      stat: "yellowKeys", amount: 1, message: "You found a yellow key."
    },
    [TILE.RED_CRYSTAL]: {
      stat: "attack", amount: 3, message: "Red crystal: attack increased by 3."
    },
    [TILE.BLUE_CRYSTAL]: {
      stat: "defence", amount: 3, message: "Blue crystal: defence increased by 3."
    },
    [TILE.POTION]: {
      stat: "hp", amount: 30, message: "Small potion: restored 30 HP."
    },
    [TILE.RED_POTION]: {
      stat: "hp", amount: 200, message: "Red potion: restored 200 HP."
    },
    [TILE.BLUE_POTION]: {
      stat: "hp", amount: 1000, message: "Blue potion: restored 1000 HP."
    },
    [TILE.IRON_SWORD]: {
      stat: "attack", amount: 10, message: "Iron sword: attack increased by 10."
    },
    [TILE.IRON_SHIELD]: {
      stat: "defence", amount: 10, message: "Iron shield: defence increased by 10."
    }
  });

  function tryOpenDoor({ player, world, floorIndex, x, y }) {
    if (player.yellowKeys === 0) {
      return { opened: false, message: "The yellow door needs a yellow key." };
    }

    player.yellowKeys -= 1;
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return { opened: true, message: "You used a yellow key." };
  }

  function collectItem({ tile, player, world, floorIndex, x, y }) {
    const effect = itemEffects[tile];
    if (!effect) return null;

    player[effect.stat] += effect.amount;
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return effect.message;
  }

  function openGate({ world, floorIndex, x, y }) {
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return "The gate opens as you approach.";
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

  return { tryOpenDoor, collectItem, openGate, getFloorTransition };
})();
