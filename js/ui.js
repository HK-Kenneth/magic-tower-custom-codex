"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.ui = (() => {
  const hud = {
    hp: document.querySelector("#hp"),
    attack: document.querySelector("#attack"),
    defence: document.querySelector("#defence"),
    gold: document.querySelector("#gold"),
    keys: document.querySelector("#keys"),
    level: document.querySelector("#level"),
    exp: document.querySelector("#exp"),
    floor: document.querySelector("#floor")
  };
  const message = document.querySelector("#message");
  const overlay = document.querySelector("#overlay");
  const overlayTitle = document.querySelector("#overlay-title");
  const overlayMessage = document.querySelector("#overlay-message");
  const restartButton = document.querySelector("#restart");

  function updateHud(player, floorNumber) {
    hud.hp.textContent = player.hp;
    hud.attack.textContent = player.attack;
    hud.defence.textContent = player.defence;
    hud.gold.textContent = player.gold;
    hud.keys.textContent = player.yellowKeys;
    hud.level.textContent = player.level;
    hud.exp.textContent = player.exp;
    hud.floor.textContent = floorNumber;
  }

  function setMessage(text) {
    message.textContent = text;
  }

  function getMessage() {
    return message.textContent;
  }

  function hideOverlay() {
    overlay.hidden = true;
  }

  function showOverlay(title, text) {
    overlayTitle.textContent = title;
    overlayMessage.textContent = text;
    overlay.hidden = false;
    restartButton.focus();
  }

  function bindRestart(onRestart) {
    restartButton.addEventListener("click", onRestart);
  }

  return {
    updateHud,
    setMessage,
    getMessage,
    hideOverlay,
    showOverlay,
    bindRestart
  };
})();
