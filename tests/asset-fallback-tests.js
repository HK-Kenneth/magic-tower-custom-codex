"use strict";

(async () => {
  const failures = [];
  let assertions = 0;
  const assert = (condition, message) => {
    assertions += 1;
    if (!condition) failures.push(message);
  };

  await PixelTower.gameController.ready;

  assert(PixelTower.assets.getStatus(
    PixelTower.ASSET.MOSS_CRAWLER_IDLE_A
  ) === "failed", "definitive image failure is recorded");
  assert(PixelTower.assets.getStatus(
    PixelTower.ASSET.SKELETON_NORMAL_IDLE_A
  ) === "failed", "definitive Skeleton image failure is recorded");
  assert(PixelTower.gameController.getState().gameState === "playing",
    "failed preload still starts the game");

  const mossEntity = PixelTower.gameController.getState().world
    .flatMap((floor) => floor.entities)
    .find((entity) =>
      entity.legacyEnemyCode === PixelTower.TILE.ENEMY_MOSS_CRAWLER
    );
  const fillCalls = [];
  let imageCalls = 0;
  const canvasContext = document.querySelector("#game").getContext("2d");
  const recordingContext = new Proxy(canvasContext, {
    get(target, property) {
      if (property === "fillRect") return (...args) => fillCalls.push(args);
      if (property === "drawImage") return () => { imageCalls += 1; };
      const value = target[property];
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, property, value) {
      target[property] = value;
      return true;
    }
  });

  PixelTower.renderer.drawEntity(recordingContext, mossEntity);
  assert(imageCalls === 0, "failed sprite does not call drawImage");
  assert(fillCalls.some(([, , width, height]) =>
    width === 28 && height === 25
  ), "failed Moss Crawler sprite uses the procedural fallback");

  const skeletonEntity = PixelTower.gameController.getState().world
    .flatMap((floor) => floor.entities)
    .find((entity) =>
      entity.legacyEnemyCode === PixelTower.TILE.ENEMY_EMBER_HORN
    );
  fillCalls.length = 0;
  PixelTower.renderer.drawEntity(recordingContext, skeletonEntity);
  assert(imageCalls === 0, "failed Skeleton sprite does not call drawImage");
  assert(fillCalls.some(([, , width, height]) =>
    width === 28 && height === 25
  ), "failed Skeleton sprite uses the procedural Ember Horn fallback");

  const result = document.querySelector("#test-result");
  result.textContent = failures.length
    ? `FAIL (${failures.length}/${assertions})\n${failures.join("\n")}`
    : `PASS (${assertions} assertions)`;
  result.dataset.status = failures.length ? "fail" : "pass";
})();
