"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.ASSET = Object.freeze({
  MOSS_CRAWLER_IDLE_A: "mossCrawlerIdleA",
  SKELETON_NORMAL_IDLE_A: "skeletonNormalIdleA"
});

PixelTower.assets = (() => {
  const sourcePaths = Object.freeze({
    [PixelTower.ASSET.MOSS_CRAWLER_IDLE_A]:
      "assets/monsters/slime/monster_slime_normal_idle_a.png",
    [PixelTower.ASSET.SKELETON_NORMAL_IDLE_A]:
      "assets/monsters/skeleton/monster_skeleton_normal_idle_a.png"
  });
  const projectRoot = new URL("../", document.currentScript.src);
  const resolvedPaths = Object.freeze(Object.fromEntries(
    Object.entries(sourcePaths).map(([key, path]) => [
      key,
      new URL(path, projectRoot).href
    ])
  ));
  const records = new Map();
  let preloadPromise = null;

  function loadAsset(key, path) {
    return new Promise((resolve) => {
      try {
        const image = new Image();
        const record = { image, status: "loading" };
        records.set(key, record);

        image.addEventListener("load", () => {
          record.status = "loaded";
          resolve();
        }, { once: true });
        image.addEventListener("error", () => {
          record.image = null;
          record.status = "failed";
          resolve();
        }, { once: true });
        image.src = path;
      } catch {
        records.set(key, { image: null, status: "failed" });
        resolve();
      }
    });
  }

  function preload() {
    if (!preloadPromise) {
      preloadPromise = Promise.all(
        Object.entries(resolvedPaths).map(([key, path]) => loadAsset(key, path))
      ).then(() => undefined, () => undefined);
    }
    return preloadPromise;
  }

  function getImage(key) {
    const record = records.get(key);
    return record?.status === "loaded" ? record.image : null;
  }

  function getStatus(key) {
    return records.get(key)?.status || "not-requested";
  }

  function getPath(key) {
    return sourcePaths[key] || null;
  }

  return { preload, getImage, getStatus, getPath };
})();
