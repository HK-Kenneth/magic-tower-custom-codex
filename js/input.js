"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.input = (() => {
  const movementKeys = {
    ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
    ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
  };

  function bindMovement(onMove) {
    window.addEventListener("keydown", (event) => {
      const movement = movementKeys[event.key];
      if (!movement) return;
      event.preventDefault();
      onMove(...movement);
    });
  }

  function bindEscape(onEscape) {
    window.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (onEscape()) event.preventDefault();
    });
  }

  return { bindMovement, bindEscape };
})();
