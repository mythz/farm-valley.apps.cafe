import type { CropData, Item, Season } from '../../types/game';

// Crop configuration data
export const CROPS_DATA: Record<string, CropData> = {
  carrot: {
    type: 'carrot',
    name: 'Carrot',
    growthTime: 4, // 4 minutes
    stages: 4,
    seedPrice: 20,
    sellPrice: 35,
    waterRequired: true,
    season: ['spring', 'fall'],
  },
  corn: {
    type: 'corn',
    name: 'Corn',
    growthTime: 10,
    stages: 5,
    seedPrice: 50,
    sellPrice: 100,
    waterRequired: true,
    season: ['summer'],
  },
  wheat: {
    type: 'wheat',
    name: 'Wheat',
    growthTime: 6,
    stages: 4,
    seedPrice: 30,
    sellPrice: 50,
    waterRequired: true,
    season: ['spring', 'summer', 'fall'],
  },
  berry: {
    type: 'berry',
    name: 'Berry Bush',
    growthTime: 8,
    stages: 5,
    seedPrice: 80,
    sellPrice: 150,
    waterRequired: true,
    season: ['spring', 'summer'],
  },
  mushroom: {
    type: 'mushroom',
    name: 'Mushroom',
    growthTime: 5,
    stages: 3,
    seedPrice: 40,
    sellPrice: 70,
    waterRequired: false,
    season: ['fall', 'winter'],
  },
  tomato: {
    type: 'tomato',
    name: 'Tomato',
    growthTime: 7,
    stages: 5,
    seedPrice: 35,
    sellPrice: 65,
    waterRequired: true,
    season: ['summer', 'fall'],
  },
};

// Item definitions
export const ITEMS_DATA: Record<string, Item> = {
  // Seeds
  carrotSeed: {
    id: 'carrotSeed',
    type: 'seed',
    name: 'Carrot Seeds',
    description: 'Plant these in spring or fall for crunchy carrots!',
    stackable: true,
    maxStack: 99,
    value: 20,
  },
  cornSeed: {
    id: 'cornSeed',
    type: 'seed',
    name: 'Corn Seeds',
    description: 'Golden corn grows in the warm summer sun.',
    stackable: true,
    maxStack: 99,
    value: 50,
  },
  wheatSeed: {
    id: 'wheatSeed',
    type: 'seed',
    name: 'Wheat Seeds',
    description: 'Versatile wheat grows in most seasons.',
    stackable: true,
    maxStack: 99,
    value: 30,
  },
  berrySeed: {
    id: 'berrySeed',
    type: 'seed',
    name: 'Berry Bush',
    description: 'Sweet berries that grow on bushes.',
    stackable: true,
    maxStack: 50,
    value: 80,
  },
  mushroomSpore: {
    id: 'mushroomSpore',
    name: 'Mushroom Spores',
    type: 'seed',
    description: 'Mysterious mushrooms that don\'t need water.',
    stackable: true,
    maxStack: 99,
    value: 40,
  },
  tomatoSeed: {
    id: 'tomatoSeed',
    type: 'seed',
    name: 'Tomato Seeds',
    description: 'Juicy red tomatoes for summer harvests.',
    stackable: true,
    maxStack: 99,
    value: 35,
  },

  // Harvested crops
  carrot: {
    id: 'carrot',
    type: 'carrot',
    name: 'Carrot',
    description: 'A crunchy orange vegetable!',
    stackable: true,
    maxStack: 99,
    value: 35,
  },
  corn: {
    id: 'corn',
    type: 'corn',
    name: 'Corn',
    description: 'Golden kernels of deliciousness.',
    stackable: true,
    maxStack: 99,
    value: 100,
  },
  wheat: {
    id: 'wheat',
    type: 'wheat',
    name: 'Wheat',
    description: 'Can be milled into flour.',
    stackable: true,
    maxStack: 99,
    value: 50,
  },
  berry: {
    id: 'berry',
    type: 'berry',
    name: 'Berries',
    description: 'Sweet and tangy forest berries.',
    stackable: true,
    maxStack: 99,
    value: 150,
  },
  mushroom: {
    id: 'mushroom',
    type: 'mushroom',
    name: 'Mushroom',
    description: 'Mysterious and earthy.',
    stackable: true,
    maxStack: 99,
    value: 70,
  },
  tomato: {
    id: 'tomato',
    type: 'tomato',
    name: 'Tomato',
    description: 'Ripe red tomatoes.',
    stackable: true,
    maxStack: 99,
    value: 65,
  },

  // Resources
  wood: {
    id: 'wood',
    type: 'wood',
    name: 'Wood',
    description: 'Chopped from trees, useful for crafting.',
    stackable: true,
    maxStack: 99,
    value: 10,
  },
  stone: {
    id: 'stone',
    type: 'stone',
    name: 'Stone',
    description: 'Mined from rocks, useful for building.',
    stackable: true,
    maxStack: 99,
    value: 15,
  },
  water: {
    id: 'water',
    type: 'water',
    name: 'Water',
    description: 'Fresh water for crops.',
    stackable: false,
    maxStack: 1,
    value: 0,
  },
  gold: {
    id: 'gold',
    type: 'gold',
    name: 'Gold Nugget',
    description: 'Shiny and valuable!',
    stackable: true,
    maxStack: 99,
    value: 500,
  },

  // Animal products
  egg: {
    id: 'egg',
    type: 'product',
    name: 'Egg',
    description: 'Fresh chicken egg.',
    stackable: true,
    maxStack: 99,
    value: 50,
  },
  milk: {
    id: 'milk',
    type: 'product',
    name: 'Milk',
    description: 'Fresh cow milk.',
    stackable: true,
    maxStack: 50,
    value: 100,
  },
  wool: {
    id: 'wool',
    type: 'product',
    name: 'Wool',
    description: 'Soft sheep wool.',
    stackable: true,
    maxStack: 50,
    value: 150,
  },

  // Crafted items
  flour: {
    id: 'flour',
    type: 'product',
    name: 'Flour',
    description: 'Milled from wheat.',
    stackable: true,
    maxStack: 99,
    value: 80,
  },
  cheese: {
    id: 'cheese',
    type: 'product',
    name: 'Cheese',
    description: 'Made from milk.',
    stackable: true,
    maxStack: 50,
    value: 200,
  },
};

// Tool energy costs
export const TOOL_ENERGY_COST = {
  hoe: 2,
  wateringCan: 1,
  axe: 3,
  pickaxe: 3,
  scythe: 2,
  fishingRod: 1,
};

// Experience rewards
export const EXPERIENCE_REWARDS = {
  plantCrop: 1,
  harvestCrop: 5,
  waterCrop: 1,
  chopTree: 3,
  mineRock: 3,
  catchFish: 2,
  feedAnimal: 1,
  collectAnimalProduct: 3,
  craftItem: 5,
  sellItem: 1,
};

// Season colors for UI theming
export const SEASON_COLORS: Record<Season, string> = {
  spring: '#7ec850',
  summer: '#ffd700',
  fall: '#ff8c42',
  winter: '#a0d5ff',
};

// Game constants
export const GAME_CONFIG = {
  TILE_SIZE: 32,
  GRID_WIDTH: 32,
  GRID_HEIGHT: 24,
  PLAYER_SPEED: 4,
  ZOOM_MIN: 0.5,
  ZOOM_MAX: 2.0,
  ZOOM_DEFAULT: 1.0,
  AUTO_SAVE_INTERVAL: 60000, // 60 seconds
  TIME_SCALE: 1, // Real-time minutes to in-game hours
};

// NPC dialogue
export const NPC_DIALOGUES = {
  bear: [
    "Hey there, farmer! Got any fish? I LOVE fish!",
    "Beautiful day in the valley, isn't it?",
    "I once caught a fish THIS big... *gestures wildly*",
  ],
  raccoon: [
    "Psst... wanna buy some... 'special' seeds?",
    "I definitely didn't steal these from Pierre's shop...",
    "Business is boomin'! Well, kinda.",
  ],
  ranger: [
    "Welcome to Farmville Valley!",
    "Remember to take care of your crops and animals!",
    "There's treasure hidden somewhere in these woods...",
  ],
  squirrel: [
    "NUTS! I need more NUTS!",
    "*chatters excitedly*",
    "Did you see where I buried my acorns?",
  ],
};

// Crafting recipes
export interface CraftingRecipe {
  id: string;
  name: string;
  result: string;
  resultQuantity: number;
  ingredients: { itemId: string; quantity: number }[];
  unlockLevel: number;
}

export const CRAFTING_RECIPES: CraftingRecipe[] = [
  {
    id: 'flour',
    name: 'Mill Flour',
    result: 'flour',
    resultQuantity: 1,
    ingredients: [{ itemId: 'wheat', quantity: 3 }],
    unlockLevel: 1,
  },
  {
    id: 'cheese',
    name: 'Make Cheese',
    result: 'cheese',
    resultQuantity: 1,
    ingredients: [{ itemId: 'milk', quantity: 2 }],
    unlockLevel: 3,
  },
];
