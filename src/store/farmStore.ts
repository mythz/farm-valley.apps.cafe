import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { v4 as uuidv4 } from 'uuid';
import type { Crop, GridPosition, Animal, Building, Resource } from '../types/game';
import { CropType, CropStage, AnimalType, BuildingType, ResourceType } from '../types/game';
import { CROP_CONFIGS } from '../game/config/crops';

interface FarmStore {
  crops: Crop[];
  animals: Animal[];
  buildings: Building[];
  resources: Resource[];
  
  // Crop actions
  plantCrop: (type: CropType, position: GridPosition, gameDay: number) => string | null;
  waterCrop: (cropId: string) => boolean;
  harvestCrop: (cropId: string) => string | null;
  updateCropGrowth: (gameDay: number) => void;
  removeCrop: (cropId: string) => void;
  
  // Animal actions
  addAnimal: (type: AnimalType, position: { x: number; y: number }, name: string) => string;
  feedAnimal: (animalId: string) => boolean;
  collectFromAnimal: (animalId: string) => string | null;
  updateAnimals: () => void;
  
  // Building actions
  placeBuilding: (type: BuildingType, position: GridPosition) => string | null;
  upgradeBuilding: (buildingId: string) => boolean;
  removeBuilding: (buildingId: string) => void;
  
  // Resource actions
  placeResource: (type: ResourceType, position: GridPosition) => string;
  damageResource: (resourceId: string, damage: number) => boolean;
  removeResource: (resourceId: string) => void;
  
  // Utility
  getCropAt: (position: GridPosition) => Crop | null;
  getResourceAt: (position: GridPosition) => Resource | null;
  getBuildingAt: (position: GridPosition) => Building | null;
}

export const useFarmStore = create<FarmStore>()(
  immer((set, get) => ({
    crops: [],
    animals: [],
    buildings: [],
    resources: [],

    // Crop actions
    plantCrop: (type: CropType, position: GridPosition, gameDay: number) => {
      const config = CROP_CONFIGS[type];
      if (!config) return null;
      
      // Check if position is already occupied
      const existing = get().getCropAt(position);
      if (existing) return null;
      
      const cropId = uuidv4();
      const newCrop: Crop = {
        id: cropId,
        type,
        stage: CropStage.Seed,
        plantedAt: gameDay,
        wateredToday: false,
        daysGrown: 0,
        position,
      };
      
      set((state) => {
        state.crops.push(newCrop);
      });
      
      return cropId;
    },

    waterCrop: (cropId: string) => {
      const { crops } = get();
      const cropIndex = crops.findIndex(c => c.id === cropId);
      if (cropIndex === -1) return false;
      
      set((state) => {
        state.crops[cropIndex].wateredToday = true;
      });
      
      return true;
    },

    harvestCrop: (cropId: string) => {
      const { crops } = get();
      const crop = crops.find(c => c.id === cropId);
      if (!crop || crop.stage !== CropStage.Harvestable) return null;
      
      const config = CROP_CONFIGS[crop.type];
      
      if (config.regrows) {
        // Reset to growing stage for regrowth
        set((state) => {
          const cropIndex = state.crops.findIndex(c => c.id === cropId);
          if (cropIndex !== -1) {
            state.crops[cropIndex].stage = CropStage.Growing;
            state.crops[cropIndex].daysGrown = 0;
          }
        });
      } else {
        // Remove the crop
        get().removeCrop(cropId);
      }
      
      return config.harvestItemId;
    },

    updateCropGrowth: (gameDay: number) => {
      set((state) => {
        state.crops.forEach(crop => {
          const config = CROP_CONFIGS[crop.type];
          
          // Check if crop needs water
          if (config.waterNeeded && !crop.wateredToday) {
            return; // Don't grow if not watered
          }
          
          // Increment growth
          crop.daysGrown += 1;
          
          // Update stage based on growth
          const totalDays = config.regrows && crop.stage === CropStage.Growing 
            ? (config.regrowthDays || 0)
            : config.growthDays;
          
          const growthPercent = crop.daysGrown / totalDays;
          
          if (growthPercent >= 1) {
            crop.stage = CropStage.Harvestable;
          } else if (growthPercent >= 0.75) {
            crop.stage = CropStage.Mature;
          } else if (growthPercent >= 0.5) {
            crop.stage = CropStage.Growing;
          } else if (growthPercent >= 0.25) {
            crop.stage = CropStage.Sprout;
          }
        });
      });
    },

    removeCrop: (cropId: string) => {
      set((state) => {
        const index = state.crops.findIndex(c => c.id === cropId);
        if (index !== -1) {
          state.crops.splice(index, 1);
        }
      });
    },

    // Animal actions
    addAnimal: (type: AnimalType, position: { x: number; y: number }, name: string) => {
      const animalId = uuidv4();
      const newAnimal: Animal = {
        id: animalId,
        type,
        name,
        happiness: 50,
        hunger: 50,
        fedToday: false,
        producedToday: false,
        position,
        age: 0,
      };
      
      set((state) => {
        state.animals.push(newAnimal);
      });
      
      return animalId;
    },

    feedAnimal: (animalId: string) => {
      const { animals } = get();
      const animalIndex = animals.findIndex(a => a.id === animalId);
      if (animalIndex === -1) return false;
      
      set((state) => {
        state.animals[animalIndex].fedToday = true;
        state.animals[animalIndex].hunger = Math.min(100, state.animals[animalIndex].hunger + 30);
        state.animals[animalIndex].happiness = Math.min(100, state.animals[animalIndex].happiness + 10);
      });
      
      return true;
    },

    collectFromAnimal: (animalId: string) => {
      const { animals } = get();
      const animal = animals.find(a => a.id === animalId);
      if (!animal || animal.producedToday || animal.happiness < 30) return null;
      
      set((state) => {
        const animalIndex = state.animals.findIndex(a => a.id === animalId);
        if (animalIndex !== -1) {
          state.animals[animalIndex].producedToday = true;
        }
      });
      
      // Return product based on animal type
      switch (animal.type) {
        case AnimalType.Chicken:
          return 'egg';
        case AnimalType.Cow:
          return 'milk';
        case AnimalType.Sheep:
          return 'wool';
        case AnimalType.Rabbit:
          return 'rabbit_foot';
        case AnimalType.Deer:
          return 'deer_antler';
        default:
          return null;
      }
    },

    updateAnimals: () => {
      set((state) => {
        state.animals.forEach(animal => {
          // Decrease hunger and happiness over time
          animal.hunger = Math.max(0, animal.hunger - 5);
          if (!animal.fedToday) {
            animal.happiness = Math.max(0, animal.happiness - 10);
          }
          animal.age += 1;
        });
      });
    },

    // Building actions
    placeBuilding: (type: BuildingType, position: GridPosition) => {
      const buildingId = uuidv4();
      const newBuilding: Building = {
        id: buildingId,
        type,
        position,
        width: 2,
        height: 2,
        level: 1,
      };
      
      set((state) => {
        state.buildings.push(newBuilding);
      });
      
      return buildingId;
    },

    upgradeBuilding: (buildingId: string) => {
      const { buildings } = get();
      const buildingIndex = buildings.findIndex(b => b.id === buildingId);
      if (buildingIndex === -1) return false;
      
      set((state) => {
        state.buildings[buildingIndex].level += 1;
      });
      
      return true;
    },

    removeBuilding: (buildingId: string) => {
      set((state) => {
        const index = state.buildings.findIndex(b => b.id === buildingId);
        if (index !== -1) {
          state.buildings.splice(index, 1);
        }
      });
    },

    // Resource actions
    placeResource: (type: ResourceType, position: GridPosition) => {
      const resourceId = uuidv4();
      const maxHealth = type === ResourceType.Wood ? 3 : 5;
      
      const newResource: Resource = {
        id: resourceId,
        type,
        position,
        health: maxHealth,
        maxHealth,
      };
      
      set((state) => {
        state.resources.push(newResource);
      });
      
      return resourceId;
    },

    damageResource: (resourceId: string, damage: number) => {
      const { resources } = get();
      const resource = resources.find(r => r.id === resourceId);
      if (!resource) return false;
      
      set((state) => {
        const resourceIndex = state.resources.findIndex(r => r.id === resourceId);
        if (resourceIndex !== -1) {
          state.resources[resourceIndex].health -= damage;
          
          if (state.resources[resourceIndex].health <= 0) {
            state.resources.splice(resourceIndex, 1);
          }
        }
      });
      
      return resource.health - damage <= 0;
    },

    removeResource: (resourceId: string) => {
      set((state) => {
        const index = state.resources.findIndex(r => r.id === resourceId);
        if (index !== -1) {
          state.resources.splice(index, 1);
        }
      });
    },

    // Utility
    getCropAt: (position: GridPosition) => {
      const { crops } = get();
      return crops.find(c => c.position.row === position.row && c.position.col === position.col) || null;
    },

    getResourceAt: (position: GridPosition) => {
      const { resources } = get();
      return resources.find(r => r.position.row === position.row && r.position.col === position.col) || null;
    },

    getBuildingAt: (position: GridPosition) => {
      const { buildings } = get();
      return buildings.find(b => 
        position.row >= b.position.row && 
        position.row < b.position.row + b.height &&
        position.col >= b.position.col && 
        position.col < b.position.col + b.width
      ) || null;
    },
  }))
);

