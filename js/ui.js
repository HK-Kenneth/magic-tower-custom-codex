"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.ui = (() => {
  const hud = {
    hp: document.querySelector("#hp"),
    attack: document.querySelector("#attack"),
    defence: document.querySelector("#defence"),
    gold: document.querySelector("#gold"),
    keys: document.querySelector("#keys"),
    redKeys: document.querySelector("#red-keys"),
    blueKeys: document.querySelector("#blue-keys"),
    level: document.querySelector("#level"),
    exp: document.querySelector("#exp"),
    floor: document.querySelector("#floor")
  };
  const message = document.querySelector("#message");
  const overlay = document.querySelector("#overlay");
  const overlayTitle = document.querySelector("#overlay-title");
  const overlayMessage = document.querySelector("#overlay-message");
  const restartButton = document.querySelector("#restart");
  const shopOverlay = document.querySelector("#shop-overlay");
  const shopTitle = document.querySelector("#shop-title");
  const shopCurrencyLabel = document.querySelector("#shop-currency-label");
  const shopCurrency = document.querySelector("#shop-currency");
  const shopOptions = document.querySelector("#shop-options");
  const shopFeedback = document.querySelector("#shop-feedback");
  const shopCloseButton = document.querySelector("#shop-close");

  function updateHud(player, floorNumber) {
    hud.hp.textContent = player.hp;
    hud.attack.textContent = player.attack;
    hud.defence.textContent = player.defence;
    hud.gold.textContent = player.gold;
    hud.keys.textContent = player.yellowKeys;
    hud.redKeys.textContent = player.redKeys;
    hud.blueKeys.textContent = player.blueKeys;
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

  function showShop(shop, currencyAmount) {
    shopTitle.textContent = shop.name;
    shopCurrencyLabel.textContent = shop.currencyLabel;
    updateShopCurrency(currencyAmount);
    setShopFeedback("Choose an upgrade.", true);
    shopOptions.replaceChildren();

    for (const option of shop.options) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "shop-option";
      button.dataset.optionId = option.id;
      button.textContent = `${option.cost} ${shop.currencyLabel} → ${option.label}`;
      shopOptions.append(button);
    }

    shopOverlay.hidden = false;
    shopOptions.querySelector("button")?.focus();
  }

  function hideShop() {
    shopOverlay.hidden = true;
  }

  function updateShopCurrency(amount) {
    shopCurrency.textContent = amount;
  }

  function setShopFeedback(text, isSuccess) {
    shopFeedback.textContent = text;
    shopFeedback.dataset.success = String(isSuccess);
  }

  function bindShopPurchase(onPurchase) {
    shopOptions.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-option-id]");
      if (button) onPurchase(button.dataset.optionId);
    });
  }

  function bindShopClose(onClose) {
    shopCloseButton.addEventListener("click", onClose);
  }

  return {
    updateHud,
    setMessage,
    getMessage,
    hideOverlay,
    showOverlay,
    bindRestart,
    showShop,
    hideShop,
    updateShopCurrency,
    setShopFeedback,
    bindShopPurchase,
    bindShopClose
  };
})();
