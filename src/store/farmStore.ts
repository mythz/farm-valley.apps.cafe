import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { v4 as uuidv4 } from 'uuid';
import type { FarmTile, Position, Crop, Animal, TileType, CropType, AnimalType } from '../types/game';

interface FarmStore {
  tiles: Map<string, FarmTile>;
  crops: Map<string, Crop>;
  animals: Map<string, Animal>;
  gridWidth: number;
  gridHeight: number;

  // Actions
  getTile: (position: Position) => FarmTile | undefined;
  setTileType: (position: Position, type: TileType) => void;
  plantCrop: (position: Position, cropType: CropType) => boolean;
  waterCrop: (position: Position) => boolean;
  harvestCrop: (position: Position) => Crop | null;
  updateCrops: (currentTime: number) => void;
  placeAnimal: (position: Position, animalType: AnimalType) => boolean;
  feedAnimal: (animalId: string) => boolean;
  collectFromAnimal: (animalId: string, currentTime: number) => string | null;
  updateAnimals: (currentTime: number) => void;
  initializeGrid: () => void;
}

const GRID_WIDTH = 32;
const GRID_HEIGHT = 24;

const positionToKey = (pos: Position): string => `${pos.x},${pos.y}`;

const createEmptyTile = (position: Position): FarmTile => ({
  position,
  type: 'grass',
  crop: null,
  building: null,
  decoration: null,
});

export const useFarmStore = create<FarmStore>()(
  immer((set, get) => ({
    tiles: new Map(),
    crops: new Map(),
    animals: new Map(),
    gridWidth: GRID_WIDTH,
    gridHeight: GRID_HEIGHT,

    getTile: (position: Position) => {
      const key = positionToKey(position);
      return get().tiles.get(key);
    },

    setTileType: (position: Position, type: TileType) =>
      set((state) => {
        const key = positionToKey(position);
        const tile = state.tiles.get(key);
        if (tile) {
          tile.type = type;
        }
      }),

    plantCrop: (position: Position, cropType: CropType) => {
      let success = false;
      set((state) => {
        const key = positionToKey(position);
        const tile = state.tiles.get(key);

        if (tile && (tile.type === 'tilled' || tile.type === 'watered') && !tile.crop) {
          const cropId = uuidv4();
          const crop: Crop = {
            id: cropId,
            type: cropType,
            plantedAt: Date.now(),
            currentStage: 0,
            isWatered: tile.type === 'watered',
            isReady: false,
            position,
          };

          tile.crop = crop;
          state.crops.set(cropId, crop);
          success = true;
        }
      });
      return success;
    },

    waterCrop: (position: Position) => {
      let success = false;
      set((state) => {
        const key = positionToKey(position);
        const tile = state.tiles.get(key);

        if (tile && tile.crop && !tile.crop.isWatered) {
          tile.crop.isWatered = true;
          tile.type = 'watered';
          success = true;
        }
      });
      return success;
    },

    harvestCrop: (position: Position) => {
      let harvestedCrop: Crop | null = null;
      set((state) => {
        const key = positionToKey(position);
        const tile = state.tiles.get(key);

        if (tile && tile.crop && tile.crop.isReady) {
          harvestedCrop = { ...tile.crop };
          state.crops.delete(tile.crop.id);
          tile.crop = null;
          tile.type = 'tilled';
        }
      });
      return harvestedCrop;
    },

    updateCrops: (currentTime: number) =>
      set((state) => {
        state.crops.forEach((crop) => {
          if (!crop.isReady) {
            // Simple growth calculation: 1 minute = 1000ms
            const minutesSincePlanted = (currentTime - crop.plantedAt) / 60000;

            // Get crop data to determine growth time
            // For now, use a simple progression: each crop takes 30 minutes (5 minutes per stage for 6 stages)
            const growthTimePerStage = 5; // minutes
            const totalStages = 6;

            const newStage = Math.min(
              totalStages - 1,
              Math.floor(minutesSincePlanted / growthTimePerStage)
            );

            crop.currentStage = newStage;

            if (newStage >= totalStages - 1) {
              crop.isReady = true;
            }
          }
        });
      }),

    placeAnimal: (position: Position, animalType: AnimalType) => {
      let success = false;
      set((state) => {
        const key = positionToKey(position);
        const tile = state.tiles.get(key);

        if (tile && tile.type === 'grass') {
          const animalId = uuidv4();
          const animal: Animal = {
            id: animalId,
            type: animalType,
            name: `${animalType}-${animalId.substring(0, 4)}`,
            position,
            happiness: 100,
            hunger: 100,
            lastFed: Date.now(),
            productionTime: 60, // 1 hour in minutes
            lastProduced: Date.now(),
          };

          state.animals.set(animalId, animal);
          success = true;
        }
      });
      return success;
    },

    feedAnimal: (animalId: string) => {
      let success = false;
      set((state) => {
        const animal = state.animals.get(animalId);
        if (animal) {
          animal.hunger = 100;
          animal.happiness = Math.min(100, animal.happiness + 10);
          animal.lastFed = Date.now();
          success = true;
        }
      });
      return success;
    },

    collectFromAnimal: (animalId: string, currentTime: number) => {
      let product: string | null = null;
      set((state) => {
        const animal = state.animals.get(animalId);
        if (animal) {
          const minutesSinceProduction = (currentTime - animal.lastProduced) / 60000;

          if (minutesSinceProduction >= animal.productionTime) {
            // Determine product based on animal type
            switch (animal.type) {
              case 'chicken':
                product = 'egg';
                break;
              case 'cow':
                product = 'milk';
                break;
              case 'sheep':
                product = 'wool';
                break;
              default:
                product = 'generic_product';
            }

            animal.lastProduced = currentTime;
          }
        }
      });
      return product;
    },

    updateAnimals: (currentTime: number) =>
      set((state) => {
        state.animals.forEach((animal) => {
          const hoursSinceFed = (currentTime - animal.lastFed) / 3600000;

          // Decrease hunger over time
          animal.hunger = Math.max(0, 100 - hoursSinceFed * 10);

          // Decrease happiness if hungry
          if (animal.hunger < 50) {
            animal.happiness = Math.max(0, animal.happiness - 1);
          }
        });
      }),

    initializeGrid: () =>
      set((state) => {
        const tiles = new Map<string, FarmTile>();

        for (let y = 0; y < GRID_HEIGHT; y++) {
          for (let x = 0; x < GRID_WIDTH; x++) {
            const position = { x, y };
            const key = positionToKey(position);

            // Create varied terrain
            let tileType: TileType = 'grass';

            // Add a small pond in the bottom right
            if (x > GRID_WIDTH - 5 && y > GRID_HEIGHT - 5) {
              tileType = 'water';
            }
            // Add some trees around the edges
            else if (
              (x === 0 || x === GRID_WIDTH - 1 || y === 0 || y === GRID_HEIGHT - 1) &&
              Math.random() > 0.7
            ) {
              tileType = 'tree';
            }
            // Add random rocks
            else if (Math.random() > 0.95) {
              tileType = 'rock';
            }

            tiles.set(key, createEmptyTile(position));
            tiles.get(key)!.type = tileType;
          }
        }

        state.tiles = tiles;
      }),
  }))
);
