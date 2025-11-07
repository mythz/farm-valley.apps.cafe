// Core game types for Farm Valley
export type Position = {
  x: number;
  y: number;
};

export type GridPosition = {
  row: number;
  col: number;
};

export enum Season {
  Spring = 'spring',
  Summer = 'summer',
  Fall = 'fall',
  Winter = 'winter',
}

export enum Weather {
  Sunny = 'sunny',
  Rainy = 'rainy',
  Cloudy = 'cloudy',
  Snowy = 'snowy',
}

export enum TimeOfDay {
  Morning = 'morning',
  Afternoon = 'afternoon',
  Evening = 'evening',
  Night = 'night',
}

export type GameTime = {
  day: number;
  season: Season;
  year: number;
  hour: number; // 0-23
  minute: number; // 0-59
  timeOfDay: TimeOfDay;
  weather: Weather;
};

export enum CropType {
  Carrot = 'carrot',
  Corn = 'corn',
  Wheat = 'wheat',
  Tomato = 'tomato',
  Potato = 'potato',
  Strawberry = 'strawberry',
  Blueberry = 'blueberry',
  Pumpkin = 'pumpkin',
  Mushroom = 'mushroom',
}

export enum CropStage {
  Seed = 'seed',
  Sprout = 'sprout',
  Growing = 'growing',
  Mature = 'mature',
  Harvestable = 'harvestable',
  Withered = 'withered',
}

export type Crop = {
  id: string;
  type: CropType;
  stage: CropStage;
  plantedAt: number; // game time
  wateredToday: boolean;
  daysGrown: number;
  position: GridPosition;
};

export enum AnimalType {
  Chicken = 'chicken',
  Cow = 'cow',
  Sheep = 'sheep',
  Rabbit = 'rabbit',
  Deer = 'deer',
}

export type Animal = {
  id: string;
  type: AnimalType;
  name: string;
  happiness: number; // 0-100
  hunger: number; // 0-100
  fedToday: boolean;
  producedToday: boolean;
  position: Position;
  age: number; // in days
};

export enum ItemType {
  Seed = 'seed',
  Crop = 'crop',
  AnimalProduct = 'animal_product',
  Resource = 'resource',
  CraftedGood = 'crafted_good',
  Tool = 'tool',
  Decoration = 'decoration',
  Food = 'food',
}

export type Item = {
  id: string;
  name: string;
  type: ItemType;
  description: string;
  value: number;
  stackable: boolean;
  maxStack: number;
  icon: string; // path to icon
};

export type InventoryItem = {
  item: Item;
  quantity: number;
};

export enum ResourceType {
  Wood = 'wood',
  Stone = 'stone',
  Iron = 'iron',
  Gold = 'gold',
  Clay = 'clay',
}

export type Resource = {
  id: string;
  type: ResourceType;
  position: GridPosition;
  health: number;
  maxHealth: number;
};

export enum BuildingType {
  Barn = 'barn',
  Coop = 'coop',
  Silo = 'silo',
  Workshop = 'workshop',
  House = 'house',
  Well = 'well',
  Fence = 'fence',
}

export type Building = {
  id: string;
  type: BuildingType;
  position: GridPosition;
  width: number;
  height: number;
  level: number;
};

export type CraftingRecipe = {
  id: string;
  name: string;
  description: string;
  inputs: { itemId: string; quantity: number }[];
  output: { itemId: string; quantity: number };
  craftingTime: number; // in seconds
  requiredBuilding?: BuildingType;
};

export enum NPCType {
  Bear = 'bear',
  Raccoon = 'raccoon',
  Ranger = 'ranger',
  Merchant = 'merchant',
  Fisherman = 'fisherman',
  Forager = 'forager',
}

export type NPC = {
  id: string;
  name: string;
  type: NPCType;
  position: Position;
  dialogue: string[];
  currentDialogueIndex: number;
  friendship: number; // 0-100
  questGiver: boolean;
  trader: boolean;
  tradeItems?: { itemId: string; price: number }[];
};

export type Quest = {
  id: string;
  title: string;
  description: string;
  giver: string; // NPC id
  objectives: QuestObjective[];
  rewards: { itemId?: string; quantity?: number; coins?: number; friendship?: number }[];
  completed: boolean;
  active: boolean;
};

export type QuestObjective = {
  id: string;
  description: string;
  type: 'collect' | 'craft' | 'talk' | 'explore' | 'harvest';
  target?: string;
  current: number;
  required: number;
  completed: boolean;
};

export enum PlayerAction {
  Idle = 'idle',
  Walking = 'walking',
  Running = 'running',
  Planting = 'planting',
  Watering = 'watering',
  Harvesting = 'harvesting',
  Chopping = 'chopping',
  Mining = 'mining',
  Fishing = 'fishing',
  Interacting = 'interacting',
}

export type Player = {
  id: string;
  name: string;
  position: Position;
  direction: 'up' | 'down' | 'left' | 'right';
  action: PlayerAction;
  energy: number; // 0-100
  coins: number;
  experience: number;
  level: number;
};

export enum TileType {
  Grass = 'grass',
  Dirt = 'dirt',
  Tilled = 'tilled',
  Watered = 'watered',
  Path = 'path',
  Water = 'water',
  Forest = 'forest',
  Mountain = 'mountain',
  Cave = 'cave',
}

export type Tile = {
  type: TileType;
  position: GridPosition;
  walkable: boolean;
  farmable: boolean;
  occupied: boolean;
  occupantId?: string;
};

export type GameState = {
  player: Player;
  time: GameTime;
  farmGrid: Tile[][];
  crops: Crop[];
  animals: Animal[];
  buildings: Building[];
  resources: Resource[];
  npcs: NPC[];
  quests: Quest[];
  activeScene: 'farm' | 'forest' | 'mountain' | 'cave' | 'town';
  paused: boolean;
  loading: boolean;
};

