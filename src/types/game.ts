// Core game types and interfaces

export type Season = 'spring' | 'summer' | 'fall' | 'winter';

export type CropType = 'carrot' | 'corn' | 'wheat' | 'berry' | 'mushroom' | 'tomato';
export type AnimalType = 'chicken' | 'cow' | 'sheep' | 'rabbit' | 'deer';
export type ResourceType = 'wood' | 'stone' | 'water' | 'gold';
export type ItemType = CropType | AnimalType | ResourceType | 'seed' | 'tool' | 'product';

export type TileType =
  | 'grass'
  | 'soil'
  | 'tilled'
  | 'watered'
  | 'path'
  | 'water'
  | 'tree'
  | 'rock'
  | 'building';

export type ToolType = 'hoe' | 'wateringCan' | 'axe' | 'pickaxe' | 'scythe' | 'fishingRod';

export interface Position {
  x: number;
  y: number;
}

export interface Item {
  id: string;
  type: ItemType;
  name: string;
  description: string;
  icon?: string;
  stackable: boolean;
  maxStack: number;
  value: number;
}

export interface InventorySlot {
  item: Item | null;
  quantity: number;
}

export interface CropData {
  type: CropType;
  name: string;
  growthTime: number; // in minutes
  stages: number;
  seedPrice: number;
  sellPrice: number;
  waterRequired: boolean;
  season: Season[];
}

export interface Crop {
  id: string;
  type: CropType;
  plantedAt: number;
  currentStage: number;
  isWatered: boolean;
  isReady: boolean;
  position: Position;
}

export interface Animal {
  id: string;
  type: AnimalType;
  name: string;
  position: Position;
  happiness: number;
  hunger: number;
  lastFed: number;
  producesItem?: string;
  productionTime: number; // in minutes
  lastProduced: number;
}

export interface FarmTile {
  position: Position;
  type: TileType;
  crop: Crop | null;
  building: Building | null;
  decoration: Decoration | null;
}

export interface Building {
  id: string;
  type: string;
  name: string;
  position: Position;
  size: { width: number; height: number };
  level: number;
}

export interface Decoration {
  id: string;
  type: string;
  name: string;
  position: Position;
}

export interface Player {
  id: string;
  name: string;
  position: Position;
  energy: number;
  maxEnergy: number;
  money: number;
  level: number;
  experience: number;
  equippedTool: ToolType | null;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: QuestObjective[];
  rewards: QuestReward[];
  isCompleted: boolean;
  isActive: boolean;
}

export interface QuestObjective {
  description: string;
  type: 'harvest' | 'collect' | 'build' | 'talk' | 'explore';
  target: string;
  current: number;
  required: number;
  isCompleted: boolean;
}

export interface QuestReward {
  type: 'money' | 'item' | 'experience';
  value: number;
  itemId?: string;
}

export interface NPC {
  id: string;
  name: string;
  position: Position;
  dialogue: string[];
  currentDialogue: number;
  friendship: number;
  quests: Quest[];
  shop?: ShopItem[];
}

export interface ShopItem {
  item: Item;
  price: number;
  stock: number; // -1 for unlimited
}

export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  currentSeason: Season;
  currentDay: number;
  currentTime: number; // 0-24 hours
  weather: 'sunny' | 'rainy' | 'cloudy' | 'snowy';
}
