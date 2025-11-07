import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { Player, Position, ToolType } from '../types/game';

interface PlayerStore extends Player {
  // Actions
  move: (position: Position) => void;
  spendEnergy: (amount: number) => boolean;
  restoreEnergy: (amount: number) => void;
  addMoney: (amount: number) => void;
  spendMoney: (amount: number) => boolean;
  addExperience: (amount: number) => void;
  equipTool: (tool: ToolType | null) => void;
  sleep: () => void;
  resetPlayer: () => void;
}

const EXPERIENCE_PER_LEVEL = 100;
const ENERGY_RESTORE_PER_SLEEP = 100;

const initialState: Player = {
  id: 'player-1',
  name: 'Farmer',
  position: { x: 8, y: 8 },
  energy: 100,
  maxEnergy: 100,
  money: 500,
  level: 1,
  experience: 0,
  equippedTool: null,
};

export const usePlayerStore = create<PlayerStore>()(
  immer((set) => ({
    ...initialState,

    move: (position: Position) =>
      set((state) => {
        state.position = position;
      }),

    spendEnergy: (amount: number) => {
      let success = false;
      set((state) => {
        if (state.energy >= amount) {
          state.energy -= amount;
          success = true;
        }
      });
      return success;
    },

    restoreEnergy: (amount: number) =>
      set((state) => {
        state.energy = Math.min(state.maxEnergy, state.energy + amount);
      }),

    addMoney: (amount: number) =>
      set((state) => {
        state.money += amount;
      }),

    spendMoney: (amount: number) => {
      let success = false;
      set((state) => {
        if (state.money >= amount) {
          state.money -= amount;
          success = true;
        }
      });
      return success;
    },

    addExperience: (amount: number) =>
      set((state) => {
        state.experience += amount;

        // Check for level up
        while (state.experience >= EXPERIENCE_PER_LEVEL * state.level) {
          state.experience -= EXPERIENCE_PER_LEVEL * state.level;
          state.level += 1;
          state.maxEnergy += 10; // Increase max energy on level up
          state.energy = state.maxEnergy; // Restore energy on level up
        }
      }),

    equipTool: (tool: ToolType | null) =>
      set((state) => {
        state.equippedTool = tool;
      }),

    sleep: () =>
      set((state) => {
        state.energy = Math.min(state.maxEnergy, state.energy + ENERGY_RESTORE_PER_SLEEP);
      }),

    resetPlayer: () =>
      set((state) => {
        Object.assign(state, initialState);
      }),
  }))
);
