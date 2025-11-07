import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { GameState, GameTime, Player } from '../types/game';
import { Season, Weather, TimeOfDay, PlayerAction } from '../types/game';

interface GameStore extends GameState {
  // Actions
  advanceTime: (minutes: number) => void;
  setPlayerPosition: (x: number, y: number) => void;
  setPlayerAction: (action: PlayerAction) => void;
  setPlayerDirection: (direction: 'up' | 'down' | 'left' | 'right') => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  addExperience: (amount: number) => void;
  useEnergy: (amount: number) => boolean;
  restoreEnergy: (amount: number) => void;
  setActiveScene: (scene: GameState['activeScene']) => void;
  togglePause: () => void;
  setLoading: (loading: boolean) => void;
  resetGame: () => void;
}

const INITIAL_TIME: GameTime = {
  day: 1,
  season: Season.Spring,
  year: 1,
  hour: 6,
  minute: 0,
  timeOfDay: TimeOfDay.Morning,
  weather: Weather.Sunny,
};

const INITIAL_PLAYER: Player = {
  id: 'player',
  name: 'Farmer',
  position: { x: 640, y: 640 }, // Center of 40x40 grid (20 * 32 = 640)
  direction: 'down',
  action: PlayerAction.Idle,
  energy: 100,
  coins: 500,
  experience: 0,
  level: 1,
};

const GRID_SIZE = 40;

const createInitialFarmGrid = () => {
  const grid = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const rowTiles = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      rowTiles.push({
        type: 'grass' as const,
        position: { row, col },
        walkable: true,
        farmable: true,
        occupied: false,
      });
    }
    grid.push(rowTiles);
  }
  return grid;
};

const createInitialResources = () => {
  const resources = [];
  const { placeResource } = require('./farmStore').useFarmStore.getState();

  // Add some trees - spread across the larger 40x40 grid
  const treePositions = [
    { row: 3, col: 3 },
    { row: 3, col: 36 },
    { row: 36, col: 3 },
    { row: 36, col: 36 },
    { row: 10, col: 20 },
    { row: 20, col: 10 },
    { row: 20, col: 30 },
    { row: 30, col: 20 },
    { row: 15, col: 15 },
    { row: 25, col: 25 },
    { row: 8, col: 28 },
    { row: 28, col: 8 },
  ];

  // Add some rocks - spread across the larger grid
  const rockPositions = [
    { row: 5, col: 15 },
    { row: 15, col: 5 },
    { row: 25, col: 15 },
    { row: 15, col: 25 },
    { row: 32, col: 12 },
    { row: 12, col: 32 },
    { row: 20, col: 20 },
  ];

  return { treePositions, rockPositions };
};

const getTimeOfDay = (hour: number): TimeOfDay => {
  if (hour >= 6 && hour < 12) return TimeOfDay.Morning;
  if (hour >= 12 && hour < 18) return TimeOfDay.Afternoon;
  if (hour >= 18 && hour < 21) return TimeOfDay.Evening;
  return TimeOfDay.Night;
};

const getSeason = (day: number): Season => {
  const dayOfYear = day % 112; // 4 seasons * 28 days
  if (dayOfYear < 28) return Season.Spring;
  if (dayOfYear < 56) return Season.Summer;
  if (dayOfYear < 84) return Season.Fall;
  return Season.Winter;
};

export const useGameStore = create<GameStore>()(
  immer((set, get) => ({
    // Initial state
    player: INITIAL_PLAYER,
    time: INITIAL_TIME,
    farmGrid: createInitialFarmGrid(),
    crops: [],
    animals: [],
    buildings: [],
    resources: [],
    npcs: [],
    quests: [],
    activeScene: 'farm',
    paused: false,
    loading: false,

    // Actions
    advanceTime: (minutes: number) => {
      set((state) => {
        state.time.minute += minutes;
        
        while (state.time.minute >= 60) {
          state.time.minute -= 60;
          state.time.hour += 1;
        }
        
        while (state.time.hour >= 24) {
          state.time.hour -= 24;
          state.time.day += 1;
          
          // Reset daily flags
          state.crops.forEach(crop => {
            crop.wateredToday = false;
          });
          state.animals.forEach(animal => {
            animal.fedToday = false;
            animal.producedToday = false;
          });
        }
        
        state.time.timeOfDay = getTimeOfDay(state.time.hour);
        state.time.season = getSeason(state.time.day);
        
        // Update year
        if (state.time.day > 112) {
          state.time.year += 1;
          state.time.day = 1;
        }
        
        // Random weather changes
        if (Math.random() < 0.05) {
          const weathers = [Weather.Sunny, Weather.Cloudy, Weather.Rainy];
          state.time.weather = weathers[Math.floor(Math.random() * weathers.length)];
        }
      });
    },

    setPlayerPosition: (x: number, y: number) => {
      set((state) => {
        state.player.position.x = x;
        state.player.position.y = y;
      });
    },

    setPlayerAction: (action: PlayerAction) => {
      set((state) => {
        state.player.action = action;
      });
    },

    setPlayerDirection: (direction: 'up' | 'down' | 'left' | 'right') => {
      set((state) => {
        state.player.direction = direction;
      });
    },

    addCoins: (amount: number) => {
      set((state) => {
        state.player.coins += amount;
      });
    },

    spendCoins: (amount: number) => {
      const { player } = get();
      if (player.coins >= amount) {
        set((state) => {
          state.player.coins -= amount;
        });
        return true;
      }
      return false;
    },

    addExperience: (amount: number) => {
      set((state) => {
        state.player.experience += amount;
        
        // Level up logic
        const expNeeded = state.player.level * 100;
        if (state.player.experience >= expNeeded) {
          state.player.level += 1;
          state.player.experience -= expNeeded;
        }
      });
    },

    useEnergy: (amount: number) => {
      const { player } = get();
      if (player.energy >= amount) {
        set((state) => {
          state.player.energy = Math.max(0, state.player.energy - amount);
        });
        return true;
      }
      return false;
    },

    restoreEnergy: (amount: number) => {
      set((state) => {
        state.player.energy = Math.min(100, state.player.energy + amount);
      });
    },

    setActiveScene: (scene: GameState['activeScene']) => {
      set((state) => {
        state.activeScene = scene;
      });
    },

    togglePause: () => {
      set((state) => {
        state.paused = !state.paused;
      });
    },

    setLoading: (loading: boolean) => {
      set((state) => {
        state.loading = loading;
      });
    },

    resetGame: () => {
      set({
        player: INITIAL_PLAYER,
        time: INITIAL_TIME,
        farmGrid: createInitialFarmGrid(),
        crops: [],
        animals: [],
        buildings: [],
        resources: [],
        npcs: [],
        quests: [],
        activeScene: 'farm',
        paused: false,
        loading: false,
      });
    },
  }))
);

