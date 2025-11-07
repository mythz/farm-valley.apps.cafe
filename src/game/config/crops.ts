import { CropType, Season } from '../../types/game';

export type CropConfig = {
  type: CropType;
  name: string;
  seedItemId: string;
  harvestItemId: string;
  growthDays: number;
  waterNeeded: boolean;
  regrows: boolean; // Does it produce multiple harvests?
  regrowthDays?: number;
  seasons: Season[];
  sellPrice: number;
  buyPrice: number;
};

export const CROP_CONFIGS: Record<CropType, CropConfig> = {
  [CropType.Carrot]: {
    type: CropType.Carrot,
    name: 'Carrot',
    seedItemId: 'carrot_seed',
    harvestItemId: 'carrot',
    growthDays: 3,
    waterNeeded: true,
    regrows: false,
    seasons: [Season.Spring, Season.Fall],
    sellPrice: 25,
    buyPrice: 10,
  },
  [CropType.Corn]: {
    type: CropType.Corn,
    name: 'Corn',
    seedItemId: 'corn_seed',
    harvestItemId: 'corn',
    growthDays: 5,
    waterNeeded: true,
    regrows: false,
    seasons: [Season.Summer],
    sellPrice: 35,
    buyPrice: 15,
  },
  [CropType.Wheat]: {
    type: CropType.Wheat,
    name: 'Wheat',
    seedItemId: 'wheat_seed',
    harvestItemId: 'wheat',
    growthDays: 4,
    waterNeeded: true,
    regrows: false,
    seasons: [Season.Spring, Season.Summer, Season.Fall],
    sellPrice: 20,
    buyPrice: 8,
  },
  [CropType.Tomato]: {
    type: CropType.Tomato,
    name: 'Tomato',
    seedItemId: 'tomato_seed',
    harvestItemId: 'tomato',
    growthDays: 6,
    waterNeeded: true,
    regrows: true,
    regrowthDays: 3,
    seasons: [Season.Summer],
    sellPrice: 30,
    buyPrice: 12,
  },
  [CropType.Potato]: {
    type: CropType.Potato,
    name: 'Potato',
    seedItemId: 'potato_seed',
    harvestItemId: 'potato',
    growthDays: 4,
    waterNeeded: true,
    regrows: false,
    seasons: [Season.Spring, Season.Fall],
    sellPrice: 25,
    buyPrice: 10,
  },
  [CropType.Strawberry]: {
    type: CropType.Strawberry,
    name: 'Strawberry',
    seedItemId: 'strawberry_seed',
    harvestItemId: 'strawberry',
    growthDays: 7,
    waterNeeded: true,
    regrows: true,
    regrowthDays: 4,
    seasons: [Season.Spring],
    sellPrice: 45,
    buyPrice: 20,
  },
  [CropType.Blueberry]: {
    type: CropType.Blueberry,
    name: 'Blueberry',
    seedItemId: 'blueberry_seed',
    harvestItemId: 'blueberry',
    growthDays: 6,
    waterNeeded: true,
    regrows: true,
    regrowthDays: 3,
    seasons: [Season.Summer],
    sellPrice: 40,
    buyPrice: 18,
  },
  [CropType.Pumpkin]: {
    type: CropType.Pumpkin,
    name: 'Pumpkin',
    seedItemId: 'pumpkin_seed',
    harvestItemId: 'pumpkin',
    growthDays: 8,
    waterNeeded: true,
    regrows: false,
    seasons: [Season.Fall],
    sellPrice: 60,
    buyPrice: 25,
  },
  [CropType.Mushroom]: {
    type: CropType.Mushroom,
    name: 'Mushroom',
    seedItemId: 'mushroom_spore',
    harvestItemId: 'mushroom',
    growthDays: 5,
    waterNeeded: false, // Mushrooms don't need watering
    regrows: true,
    regrowthDays: 2,
    seasons: [Season.Spring, Season.Fall],
    sellPrice: 70,
    buyPrice: 30,
  },
};

