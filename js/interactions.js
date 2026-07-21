"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.interactions = (() => {
  const { TILE } = PixelTower;
  const keyColours = Object.freeze([
    {
      keyTile: TILE.YELLOW_KEY,
      doorTile: TILE.YELLOW_DOOR,
      inventoryProperty: "yellowKeys",
      pickupMessage: "You found a yellow key.",
      successMessage: "You used a yellow key.",
      failureMessage: "The yellow door needs a yellow key."
    },
    {
      keyTile: TILE.RED_KEY,
      doorTile: TILE.RED_DOOR,
      inventoryProperty: "redKeys",
      pickupMessage: "Picked up a red key.",
      successMessage: "Used a red key.",
      failureMessage: "You need a red key."
    },
    {
      keyTile: TILE.BLUE_KEY,
      doorTile: TILE.BLUE_DOOR,
      inventoryProperty: "blueKeys",
      pickupMessage: "Picked up a blue key.",
      successMessage: "Used a blue key.",
      failureMessage: "You need a blue key."
    }
  ]);
  const keysByTile = Object.fromEntries(keyColours.map((key) => [key.keyTile, key]));
  const doorsByTile = Object.fromEntries(keyColours.map((key) => [key.doorTile, key]));
  const itemEffects = Object.freeze({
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
  });
  const equipmentByTile = Object.freeze({
    [TILE.IRON_SWORD]: {
      equipmentId: "ironSword", message: "Iron sword: attack increased by 10."
    },
    [TILE.IRON_SHIELD]: {
      equipmentId: "ironShield", message: "Iron shield: defence increased by 10."
    }
  });

  function isDoor(tile) {
    return Boolean(doorsByTile[tile]);
  }

  function tryOpenDoor({ tile, player, world, floorIndex, x, y }) {
    const door = doorsByTile[tile];
    if (player[door.inventoryProperty] === 0) {
      return { opened: false, message: door.failureMessage };
    }

    player[door.inventoryProperty] -= 1;
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return { opened: true, message: door.successMessage };
  }

  function collectItem({ tile, player, world, floorIndex, x, y }) {
    const key = keysByTile[tile];
    if (key) {
      player[key.inventoryProperty] += 1;
      PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
      return key.pickupMessage;
    }

    const effect = itemEffects[tile];
    if (effect) {
      player[effect.stat] += effect.amount;
      PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
      return effect.message;
    }

    const equipmentItem = equipmentByTile[tile];
    if (!equipmentItem) return null;

    const equipment = PixelTower.catalogues.equipmentById[equipmentItem.equipmentId];
    player[equipment.stat] += equipment.bonus;
    PixelTower.map.setTile(world, floorIndex, x, y, TILE.FLOOR);
    return equipmentItem.message;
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

  return { isDoor, tryOpenDoor, collectItem, openGate, getFloorTransition };
})();
