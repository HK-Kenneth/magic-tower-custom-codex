"use strict";

window.PixelTower = window.PixelTower || {};

PixelTower.entities = (() => {
  function resolveMonsterDefinition(entity) {
    if (entity.monsterId) {
      const definition = PixelTower.catalogues?.monsterById[entity.monsterId];
      if (!definition) throw new Error(`Unknown monster catalogue id "${entity.monsterId}".`);
      return definition;
    }

    if (entity.legacyEnemyCode) {
      const definition = PixelTower.enemyTypes?.[entity.legacyEnemyCode];
      if (!definition) throw new Error(`Unknown legacy enemy code "${entity.legacyEnemyCode}".`);
      return definition;
    }

    throw new Error(`Monster entity "${entity.id || "unknown"}" has no monster identity.`);
  }

  function createMonsterEntity(placement) {
    if (typeof placement.id !== "string" || placement.id.trim() === "") {
      throw new Error("A monster entity requires a non-empty string id.");
    }

    const identityCount = Number(Boolean(placement.monsterId)) +
      Number(Boolean(placement.legacyEnemyCode));
    if (identityCount !== 1) {
      throw new Error("A monster entity requires exactly one monster identity.");
    }

    const definition = resolveMonsterDefinition(placement);
    return {
      id: placement.id,
      kind: "monster",
      monsterId: placement.monsterId || null,
      legacyEnemyCode: placement.legacyEnemyCode || null,
      x: placement.x,
      y: placement.y,
      width: definition.width ?? 1,
      height: definition.height ?? 1
    };
  }

  function getEntityOccupiedTiles(entity) {
    const occupiedTiles = [];
    for (let y = entity.y; y < entity.y + entity.height; y += 1) {
      for (let x = entity.x; x < entity.x + entity.width; x += 1) {
        occupiedTiles.push({ x, y });
      }
    }
    return occupiedTiles;
  }

  function entityOccupiesTile(entity, x, y) {
    return x >= entity.x && x < entity.x + entity.width &&
      y >= entity.y && y < entity.y + entity.height;
  }

  function findEntityAtTile(floor, x, y) {
    return floor.entities.find((entity) => entityOccupiesTile(entity, x, y)) || null;
  }

  function isValidEntityTerrain(tile) {
    return tile === PixelTower.TILE.FLOOR;
  }

  function canPlaceEntity(entity, floor) {
    if (entity.kind !== "monster" || !entity.id ||
        !Number.isInteger(entity.x) || !Number.isInteger(entity.y) ||
        !Number.isInteger(entity.width) || entity.width <= 0 ||
        !Number.isInteger(entity.height) || entity.height <= 0) {
      return false;
    }

    return getEntityOccupiedTiles(entity).every(({ x, y }) => {
      const row = floor.tiles[y];
      if (!row || x < 0 || x >= row.length || !isValidEntityTerrain(row[x])) return false;
      return !floor.entities.some((other) =>
        other !== entity && entityOccupiesTile(other, x, y)
      );
    });
  }

  function validateFloorEntities(floor) {
    const ids = new Set();
    floor.entities.forEach((entity) => {
      resolveMonsterDefinition(entity);
      if (ids.has(entity.id)) throw new Error(`Duplicate entity id "${entity.id}".`);
      ids.add(entity.id);
      if (!canPlaceEntity(entity, floor)) {
        throw new Error(`Entity "${entity.id}" has an invalid or overlapping footprint.`);
      }
    });
    return true;
  }

  function initializeFloorEntities(floor, placements) {
    floor.entities = [];
    placements.forEach((placement) => {
      const entity = createMonsterEntity(placement);
      if (!canPlaceEntity(entity, floor)) {
        throw new Error(`Cannot place entity "${entity.id}" at ${entity.x},${entity.y}.`);
      }
      floor.entities.push(entity);
    });
    validateFloorEntities(floor);
    return floor;
  }

  function createCombatant(entity) {
    return {
      ...resolveMonsterDefinition(entity),
      x: entity.x,
      y: entity.y
    };
  }

  function removeEntity(floor, entity) {
    const index = floor.entities.indexOf(entity);
    if (index === -1) return false;
    floor.entities.splice(index, 1);
    return true;
  }

  return {
    getEntityOccupiedTiles,
    entityOccupiesTile,
    findEntityAtTile,
    isValidEntityTerrain,
    canPlaceEntity,
    validateFloorEntities,
    initializeFloorEntities,
    createMonsterEntity,
    resolveMonsterDefinition,
    createCombatant,
    removeEntity
  };
})();
