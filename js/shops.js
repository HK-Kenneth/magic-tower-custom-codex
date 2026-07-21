"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.shops = (() => {
  const { TILE } = PixelTower;
  const definitions = Object.freeze({
    [TILE.EXP_SHOP]: {
      tile: TILE.EXP_SHOP,
      name: "EXP Shop",
      currency: "exp",
      currencyLabel: "EXP",
      options: [
        {
          id: "level",
          cost: 100,
          label: "+1 Level",
          effect: { type: "level", levels: 1 }
        },
        {
          id: "attack",
          cost: 30,
          label: "+5 Attack",
          effect: { type: "stat", property: "attack", amount: 5 }
        },
        {
          id: "defence",
          cost: 30,
          label: "+5 Defence",
          effect: { type: "stat", property: "defence", amount: 5 }
        }
      ]
    },
    [TILE.COIN_SHOP]: {
      tile: TILE.COIN_SHOP,
      name: "Coin Shop",
      currency: "gold",
      currencyLabel: "Gold",
      options: [
        {
          id: "hp",
          cost: 25,
          label: "+800 HP",
          effect: { type: "stat", property: "hp", amount: 800 }
        },
        {
          id: "attack",
          cost: 25,
          label: "+4 Attack",
          effect: { type: "stat", property: "attack", amount: 4 }
        },
        {
          id: "defence",
          cost: 25,
          label: "+4 Defence",
          effect: { type: "stat", property: "defence", amount: 4 }
        }
      ]
    },
    [TILE.ADVANCED_COIN_SHOP]: {
      tile: TILE.ADVANCED_COIN_SHOP,
      name: "Advanced Coin Shop",
      currency: "gold",
      currencyLabel: "Gold",
      options: [
        {
          id: "hp",
          cost: 100,
          label: "+4000 HP",
          effect: { type: "stat", property: "hp", amount: 4000 }
        },
        {
          id: "attack",
          cost: 100,
          label: "+20 Attack",
          effect: { type: "stat", property: "attack", amount: 20 }
        },
        {
          id: "defence",
          cost: 100,
          label: "+20 Defence",
          effect: { type: "stat", property: "defence", amount: 20 }
        }
      ]
    }
  });

  function getDefinition(tile) {
    return definitions[tile] ?? null;
  }

  function purchase(player, shop, optionId) {
    const option = shop.options.find((candidate) => candidate.id === optionId);
    if (!option) {
      return { success: false, type: "warning", message: "That option is unavailable." };
    }

    if (player[shop.currency] < option.cost) {
      return {
        success: false,
        type: "warning",
        message: `Not enough ${shop.currencyLabel}.`
      };
    }

    player[shop.currency] -= option.cost;
    if (option.effect.type === "level") {
      PixelTower.levelUp(player, option.effect.levels);
    } else {
      player[option.effect.property] += option.effect.amount;
    }

    return {
      success: true,
      type: "success",
      message: `Purchased ${formatFeedbackLabel(option.label)}.`
    };
  }

  function formatFeedbackLabel(label) {
    return label.replace("Attack", "ATK").replace("Defence", "DEF");
  }

  return { getDefinition, purchase };
})();
