"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.catalogues = (() => {
  function freezeEntries(entries, normalize = (entry) => entry) {
    return Object.freeze(entries.map((entry) => Object.freeze(normalize(entry))));
  }

  function indexById(entries) {
    return Object.freeze(Object.fromEntries(entries.map((entry) => [entry.id, entry])));
  }

  function validateCatalogue(name, entries, requiredFields) {
    const ids = new Set();

    entries.forEach((entry) => {
      requiredFields.forEach((field) => {
        if (entry[field] === undefined) {
          throw new Error(`${name} entry "${entry.id || "unknown"}" is missing ${field}.`);
        }
      });

      if (ids.has(entry.id)) throw new Error(`${name} contains duplicate id "${entry.id}".`);
      ids.add(entry.id);
    });
  }

  const monsters = freezeEntries([
    { id: "greenSlime", name: "Green Slime", hp: 35, attack: 18, defence: 1, gold: 1, exp: 1 },
    { id: "redSlime", name: "Red Slime", hp: 45, attack: 20, defence: 2, gold: 2, exp: 2 },
    { id: "largeSlime", name: "Large Slime", hp: 130, attack: 60, defence: 3, gold: 8, exp: 8 },
    { id: "slimeGhost", name: "Slime Man (Ghost)", hp: 320, attack: 140, defence: 20, gold: 30, exp: 30 },
    { id: "slimeKing", name: "Slime King", hp: 360, attack: 310, defence: 20, gold: 40, exp: 40 },
    { id: "smallBat", name: "Small Bat", hp: 35, attack: 38, defence: 3, gold: 3, exp: 3 },
    { id: "largeBat", name: "Large Bat", hp: 60, attack: 100, defence: 8, gold: 12, exp: 12 },
    { id: "vampireBat", name: "Vampire Bat", hp: 200, attack: 390, defence: 90, gold: 50, exp: 50 },
    { id: "vampire", name: "Vampire", hp: 444, attack: 199, defence: 66, gold: 144, exp: 144 },
    { id: "skeleton", name: "Skeleton", hp: 50, attack: 42, defence: 6, gold: 6, exp: 6 },
    { id: "skeletonSoldier", name: "Skeleton Soldier", hp: 55, attack: 52, defence: 12, gold: 8, exp: 8 },
    { id: "skeletonCaptain", name: "Skeleton Captain", hp: 100, attack: 65, defence: 15, gold: 30, exp: 30 },
    { id: "ghostWarrior", name: "Ghost Warrior", hp: 220, attack: 180, defence: 30, gold: 35, exp: 35 },
    { id: "juniorMage", name: "Junior Mage", hp: 60, attack: 32, defence: 8, gold: 5, exp: 5 },
    { id: "seniorMage", name: "Senior Mage", hp: 100, attack: 95, defence: 30, gold: 22, exp: 22 },
    { id: "orc", name: "Orc", hp: 260, attack: 85, defence: 5, gold: 18, exp: 18 },
    { id: "orcSamurai", name: "Orc Samurai", hp: 320, attack: 120, defence: 15, gold: 30, exp: 30 },
    { id: "juniorGuard", name: "Junior Guard", hp: 50, attack: 48, defence: 22, gold: 12, exp: 12 },
    { id: "intermediateGuard", name: "Intermediate Guard", hp: 100, attack: 180, defence: 110, gold: 100, exp: 100 },
    { id: "seniorGuard", name: "Senior Guard", hp: 180, attack: 460, defence: 360, gold: 200, exp: 200 },
    { id: "stoneMan", name: "Stone Man", hp: 20, attack: 100, defence: 68, gold: 28, exp: 28 },
    { id: "warrior", name: "Warrior", hp: 210, attack: 200, defence: 65, gold: 45, exp: 45 },
    { id: "knight", name: "Knight", hp: 160, attack: 230, defence: 105, gold: 65, exp: 65 },
    { id: "knightCaptain", name: "Knight Captain", hp: 120, attack: 150, defence: 50, gold: 100, exp: 100 },
    { id: "darkKnight", name: "Dark Knight", hp: 180, attack: 430, defence: 210, gold: 120, exp: 120 },
    { id: "twoHandedSwordsman", name: "Two-Handed Swordsman", hp: 100, attack: 680, defence: 50, gold: 55, exp: 55 },
    { id: "juniorWizard", name: "Junior Wizard", hp: 220, attack: 370, defence: 110, gold: 80, exp: 80 },
    { id: "seniorWizard", name: "Senior Wizard", hp: 200, attack: 380, defence: 130, gold: 90, exp: 90 },
    { id: "giantSquid", name: "Giant Squid", hp: 1200, attack: 180, defence: 20, gold: 100, exp: 100 },
    { id: "magicDragon", name: "Magic Dragon", hp: 1500, attack: 600, defence: 250, gold: 800, exp: 800 },
    { id: "magicGuard", name: "Magic Guard", hp: 230, attack: 450, defence: 100, gold: 100, exp: 100 },
    { id: "greatMage", name: "Great Mage", hp: 4500, attack: 560, defence: 310, gold: 1000, exp: 1000 },
    { id: "demonKing", name: "Demon King", hp: 8000, attack: 5000, defence: 1000, gold: 500, exp: 500 },
    { id: "sealedDemonKing", name: "Demon King (After Being Sealed)", hp: 800, attack: 500, defence: 100, gold: 500, exp: 500 },
    { id: "flashDemonKing", name: "Demon King (Flash Chinese Version)", hp: 5000, attack: 1580, defence: 190, gold: 500, exp: 500 }
  ], (monster) => ({
    ...monster,
    width: monster.width ?? 1,
    height: monster.height ?? 1
  }));

  const equipment = freezeEntries([
    { id: "ironSword", name: "Iron Sword", category: "sword", stat: "attack", bonus: 10, tier: 1 },
    { id: "silverSword", name: "Silver Sword", category: "sword", stat: "attack", bonus: 20, tier: 2 },
    { id: "knightSword", name: "Knight Sword", category: "sword", stat: "attack", bonus: 40, tier: 3 },
    { id: "holySword", name: "Holy Sword", category: "sword", stat: "attack", bonus: 50, tier: 4 },
    { id: "sacredSword", name: "Sacred Sword", category: "sword", stat: "attack", bonus: 100, tier: 5 },
    { id: "ironShield", name: "Iron Shield", category: "shield", stat: "defence", bonus: 10, tier: 1 },
    { id: "silverShield", name: "Silver Shield", category: "shield", stat: "defence", bonus: 20, tier: 2 },
    { id: "knightShield", name: "Knight Shield", category: "shield", stat: "defence", bonus: 40, tier: 3 },
    { id: "holyShield", name: "Holy Shield", category: "shield", stat: "defence", bonus: 50, tier: 4 },
    { id: "sacredShield", name: "Sacred Shield", category: "shield", stat: "defence", bonus: 100, tier: 5 }
  ]);

  validateCatalogue("Monster catalogue", monsters, [
    "id", "name", "hp", "attack", "defence", "gold", "exp", "width", "height"
  ]);
  validateCatalogue("Equipment catalogue", equipment, ["id", "name", "category", "stat", "bonus", "tier"]);

  monsters.forEach((monster) => {
    if (!Number.isInteger(monster.width) || monster.width <= 0 ||
        !Number.isInteger(monster.height) || monster.height <= 0) {
      throw new Error(`Monster catalogue entry "${monster.id}" has invalid footprint dimensions.`);
    }
  });

  return Object.freeze({
    monsters,
    monsterById: indexById(monsters),
    equipment,
    equipmentById: indexById(equipment)
  });
})();
