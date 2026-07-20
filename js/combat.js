"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.resolveCombat = function resolveCombat(player, enemy) {
  const playerDamage = Math.max(0, player.attack - enemy.defence);

  if (playerDamage === 0) {
    return {
      outcome: "blocked",
      message: "Your attack cannot pierce the guardian's armour."
    };
  }

  const roundsToWin = Math.ceil(enemy.hp / playerDamage);
  const enemyDamage = Math.max(0, enemy.attack - player.defence);
  const damageTaken = Math.max(0, roundsToWin - 1) * enemyDamage;
  player.hp = Math.max(0, player.hp - damageTaken);

  if (player.hp === 0) {
    return {
      outcome: "defeat",
      message: `The guardian dealt ${damageTaken} damage.`
    };
  }

  enemy.alive = false;
  player.gold += enemy.gold;
  return {
    outcome: "victory",
    message: `Victory! You took ${damageTaken} damage and found ${enemy.gold} gold.`
  };
};
