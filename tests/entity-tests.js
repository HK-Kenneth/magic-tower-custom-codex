"use strict";

(async () => {
  await PixelTower.gameController.ready;

  const failures = [];
  let assertions = 0;

  function assert(condition, message) {
    assertions += 1;
    if (!condition) failures.push(message);
  }

  function assertThrows(callback, message) {
    let threw = false;
    try {
      callback();
    } catch {
      threw = true;
    }
    assert(threw, message);
  }

  function createOpenTestFloor() {
    return {
      name: "Entity Integration Test",
      tiles: Array.from({ length: 13 }, (_, y) =>
        Array.from({ length: 13 }, (_, x) =>
          x === 0 || y === 0 || x === 12 || y === 12 ? TILE.WALL : TILE.FLOOR
        )
      ),
      entities: []
    };
  }

  function configureIntegrationFloor() {
    PixelTower.gameController.resetGame();
    const state = PixelTower.gameController.getState();
    state.world[0] = createOpenTestFloor();
    state.player.x = 1;
    state.player.y = 1;
    return state;
  }

  const { assets, entities, map, ASSET, TILE, ENEMY_TILES } = PixelTower;
  const mossImage = assets.getImage(ASSET.MOSS_CRAWLER_IDLE_A);
  assert(assets.getStatus(ASSET.MOSS_CRAWLER_IDLE_A) === "loaded",
    "Moss Crawler sprite preload succeeds");
  assert(mossImage?.naturalWidth === 48 && mossImage?.naturalHeight === 48,
    "Moss Crawler sprite has native 48x48 dimensions");
  const skeletonImage = assets.getImage(ASSET.SKELETON_NORMAL_IDLE_A);
  assert(assets.getStatus(ASSET.SKELETON_NORMAL_IDLE_A) === "loaded",
    "Skeleton sprite preload succeeds");
  assert(skeletonImage?.naturalWidth === 48 && skeletonImage?.naturalHeight === 48,
    "Skeleton sprite has native 48x48 dimensions");
  const sourceEnemyCount = PixelTower.floorDefinitions.reduce(
    (total, floor) => total + floor.tiles.join("").split("")
      .filter((tile) => ENEMY_TILES.includes(tile)).length,
    0
  );
  const world = map.createWorld();
  const runtimeEntities = world.flatMap((floor) => floor.entities);

  assert(sourceEnemyCount > 0, "production fixture contains legacy enemies");
  assert(runtimeEntities.length === sourceEnemyCount, "one entity per legacy tile");
  assert(world.every((floor) => floor.tiles.every((row) =>
    row.every((tile) => !ENEMY_TILES.includes(tile))
  )), "legacy enemy characters leave runtime terrain");
  assert(runtimeEntities.every((entity) =>
    entity.width === 1 && entity.height === 1
  ), "legacy entities remain 1x1");
  assert(PixelTower.catalogues.monsters.every((monster) =>
    monster.width === 1 && monster.height === 1
  ), "catalogue dimensions default to 1x1");
  assertThrows(() => entities.createMonsterEntity({
    legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER, x: 1, y: 1
  }), "missing entity ids are rejected");
  assertThrows(() => entities.createMonsterEntity({
    id: "", legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER, x: 1, y: 1
  }), "empty entity ids are rejected");
  assertThrows(() => entities.createMonsterEntity({
    id: 42, legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER, x: 1, y: 1
  }), "non-string entity ids are rejected");

  const legacyEntity = runtimeEntities[0];
  const legacyDefinition = entities.resolveMonsterDefinition(legacyEntity);
  const legacyCombatant = entities.createCombatant(legacyEntity);
  assert(legacyCombatant.name === legacyDefinition.name &&
    legacyCombatant.hp === legacyDefinition.hp &&
    legacyCombatant.gold === legacyDefinition.gold &&
    legacyCombatant.exp === legacyDefinition.exp,
  "legacy combat values remain unchanged");

  const originalCatalogues = PixelTower.catalogues;
  const testBoss = Object.freeze({
    id: "testBoss",
    name: "Test Boss",
    hp: 100,
    attack: 20,
    defence: 10,
    gold: 1,
    exp: 1,
    width: 3,
    height: 3
  });
  PixelTower.catalogues = Object.freeze({
    ...originalCatalogues,
    monsterById: Object.freeze({
      ...originalCatalogues.monsterById,
      testBoss
    })
  });

  const testFloor = createOpenTestFloor();
  const boss = entities.createMonsterEntity({
    id: "boss-1",
    monsterId: "testBoss",
    x: 4,
    y: 4
  });
  assert(entities.canPlaceEntity(boss, testFloor), "3x3 placement is valid");
  testFloor.entities.push(boss);
  const occupied = entities.getEntityOccupiedTiles(boss);
  assert(occupied.length === 9, "3x3 footprint contains nine tiles");
  assert(occupied.every(({ x, y }) =>
    entities.findEntityAtTile(testFloor, x, y) === boss
  ), "every occupied tile resolves the same entity");

  const canvas = document.querySelector("#game");
  const context = canvas.getContext("2d");
  const renderOperations = PixelTower.renderer.drawEntities(
    context, { entities: [boss] }
  );
  assert(renderOperations === 1, "one entity produces one entity render operation");

  const legacyDrawCalls = [];
  const imageDrawCalls = [];
  const recordingContext = new Proxy(context, {
    get(target, property) {
      if (property === "fillRect") {
        return (...args) => legacyDrawCalls.push(args);
      }
      if (property === "drawImage") {
        return (...args) => imageDrawCalls.push(args);
      }
      const value = target[property];
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, property, value) {
      target[property] = value;
      return true;
    }
  });
  PixelTower.renderer.drawEntity(recordingContext, legacyEntity);
  const legacyPx = legacyEntity.x * PixelTower.TILE_SIZE;
  const legacyPy = legacyEntity.y * PixelTower.TILE_SIZE;
  assert(imageDrawCalls.length === 1, "Moss Crawler sprite draws exactly once");
  assert(imageDrawCalls[0].length === 3 &&
    imageDrawCalls[0][0] === mossImage &&
    imageDrawCalls[0][1] === legacyPx &&
    imageDrawCalls[0][2] === legacyPy,
  "Moss Crawler uses the full native image at its exact tile position");
  assert(recordingContext.imageSmoothingEnabled === false,
    "pixel-art image smoothing is disabled");

  const originalGetImage = assets.getImage;
  assets.getImage = () => null;
  imageDrawCalls.length = 0;
  legacyDrawCalls.length = 0;
  PixelTower.renderer.drawEntity(recordingContext, legacyEntity);
  assets.getImage = originalGetImage;
  assert(imageDrawCalls.length === 0, "unavailable sprite skips image drawing");
  assert(legacyDrawCalls.some(([x, y, width, height]) =>
    x === legacyPx + 10 && y === legacyPy + 15 &&
    width === 28 && height === 25
  ), "unavailable sprite uses the procedural Moss Crawler fallback");

  const skeletonEntity = runtimeEntities.find((entity) =>
    entity.legacyEnemyCode === TILE.ENEMY_EMBER_HORN
  );
  imageDrawCalls.length = 0;
  PixelTower.renderer.drawEntity(recordingContext, skeletonEntity);
  const skeletonPx = skeletonEntity.x * PixelTower.TILE_SIZE;
  const skeletonPy = skeletonEntity.y * PixelTower.TILE_SIZE;
  assert(imageDrawCalls.length === 1, "Skeleton sprite draws exactly once");
  assert(imageDrawCalls[0].length === 3 &&
    imageDrawCalls[0][0] === skeletonImage &&
    imageDrawCalls[0][1] === skeletonPx &&
    imageDrawCalls[0][2] === skeletonPy,
  "Skeleton uses the full native image at its exact tile position");

  const proceduralEntity = runtimeEntities.find((entity) =>
    entity.legacyEnemyCode === TILE.ENEMY_VOID_SENTINEL
  );
  imageDrawCalls.length = 0;
  PixelTower.renderer.drawEntity(recordingContext, proceduralEntity);
  assert(imageDrawCalls.length === 0, "Void Sentinel remains procedural");

  const terrainBeforeRemoval = testFloor.tiles.map((row) => row.join(""));
  assert(entities.removeEntity(testFloor, boss), "entity removal succeeds");
  assert(testFloor.entities.length === 0, "full footprint is released");
  assert(testFloor.tiles.every((row, index) =>
    row.join("") === terrainBeforeRemoval[index]
  ), "removal preserves underlying and neighboring terrain");

  const obstructedFloor = {
    ...testFloor,
    tiles: testFloor.tiles.map((row) => row.slice()),
    entities: []
  };
  obstructedFloor.tiles[5][5] = TILE.WALL;
  assert(!entities.canPlaceEntity(boss, obstructedFloor), "blocked terrain is rejected");
  assert(!entities.canPlaceEntity({ ...boss, x: 11 }, testFloor), "out-of-bounds footprint is rejected");
  assert(!entities.canPlaceEntity({ ...boss, width: 0 }, testFloor), "invalid dimensions are rejected");
  testFloor.entities.push(boss);
  const overlap = { ...boss, id: "boss-2", x: 5, y: 5 };
  assert(!entities.canPlaceEntity(overlap, testFloor), "entity overlap is rejected");
  testFloor.entities.length = 0;
  assertThrows(() => entities.createMonsterEntity({
    id: "unknown",
    monsterId: "missingMonster",
    x: 1,
    y: 1
  }), "unknown catalogue references are rejected");

  const blockedPlayer = PixelTower.createPlayer();
  blockedPlayer.attack = 0;
  testFloor.entities.push(boss);
  const blockedCombatant = entities.createCombatant(boss);
  assert(PixelTower.resolveCombat(blockedPlayer, blockedCombatant).outcome === "blocked",
    "blocked combat remains blocked");
  assert(entities.findEntityAtTile(testFloor, 4, 4) === boss,
    "blocked combat retains the complete entity footprint");
  testFloor.entities.length = 0;

  let integrationState = configureIntegrationFloor();
  const beatableEntity = entities.createMonsterEntity({
    id: "beatable-legacy",
    legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER,
    x: 2,
    y: 1
  });
  integrationState.world[0].entities.push(beatableEntity);
  PixelTower.gameController.movePlayer(1, 0);
  integrationState = PixelTower.gameController.getState();
  assert(integrationState.player.hp === 85, "movement combat keeps existing damage");
  assert(integrationState.player.gold === 15, "movement combat awards existing gold");
  assert(integrationState.player.exp === 20, "movement combat awards existing EXP");
  assert(!integrationState.world[0].entities.includes(beatableEntity),
    "victory removes the persistent entity");
  assert(integrationState.player.x === 2 && integrationState.player.y === 1,
    "victory moves the player onto the contacted tile");

  integrationState = configureIntegrationFloor();
  integrationState.player.attack = 0;
  const blockedEntity = entities.createMonsterEntity({
    id: "blocked-legacy",
    legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER,
    x: 2,
    y: 1
  });
  integrationState.world[0].entities.push(blockedEntity);
  PixelTower.gameController.movePlayer(1, 0);
  integrationState = PixelTower.gameController.getState();
  assert(integrationState.world[0].entities.includes(blockedEntity),
    "blocked movement retains the entity");
  assert(integrationState.player.x === 1 && integrationState.player.y === 1,
    "blocked movement retains the player position");
  assert(entities.findEntityAtTile(integrationState.world[0], 2, 1) === blockedEntity,
    "blocked movement retains the complete footprint");

  integrationState = configureIntegrationFloor();
  integrationState.player.hp = 1;
  const defeatingEntity = entities.createMonsterEntity({
    id: "defeating-legacy",
    legacyEnemyCode: TILE.ENEMY_MOSS_CRAWLER,
    x: 2,
    y: 1
  });
  integrationState.world[0].entities.push(defeatingEntity);
  PixelTower.gameController.movePlayer(1, 0);
  integrationState = PixelTower.gameController.getState();
  assert(integrationState.world[0].entities.includes(defeatingEntity),
    "player defeat retains the entity");
  assert(integrationState.player.x === 1 && integrationState.player.y === 1,
    "player defeat retains the player position");
  assert(integrationState.gameState === "gameover",
    "player defeat enters the existing game-over state");

  integrationState = configureIntegrationFloor();
  integrationState.player.x = 1;
  integrationState.player.y = 2;
  integrationState.player.attack = 1000;
  integrationState.player.defence = 1000;
  const integrationBoss = entities.createMonsterEntity({
    id: "integration-boss",
    monsterId: "testBoss",
    x: 2,
    y: 1
  });
  integrationState.world[0].entities.push(integrationBoss);
  PixelTower.gameController.movePlayer(1, 0);
  integrationState = PixelTower.gameController.getState();
  assert(integrationState.player.x === 2 && integrationState.player.y === 2,
    "non-anchor contact moves onto the contacted footprint tile");
  assert(integrationState.player.gold === 1 && integrationState.player.exp === 1,
    "non-anchor contact awards exactly one encounter");
  assert(!integrationState.world[0].entities.includes(integrationBoss),
    "non-anchor victory removes the same 3x3 entity");

  PixelTower.catalogues = originalCatalogues;

  const result = document.querySelector("#test-result");
  result.textContent = failures.length
    ? `FAIL (${failures.length}/${assertions})\n${failures.join("\n")}`
    : `PASS (${assertions} assertions)`;
  result.dataset.status = failures.length ? "fail" : "pass";
})();
