import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { GameState, Season } from '../types/game';

interface GameStore extends GameState {
  // Actions
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  advanceTime: (hours: number) => void;
  advanceDay: () => void;
  changeSeason: (season: Season) => void;
  setWeather: (weather: GameState['weather']) => void;
  resetGame: () => void;
}

const HOURS_PER_DAY = 24;
const DAYS_PER_SEASON = 28;

const initialState: GameState = {
  isPlaying: false,
  isPaused: false,
  currentSeason: 'spring',
  currentDay: 1,
  currentTime: 6, // Start at 6 AM
  weather: 'sunny',
};

export const useGameStore = create<GameStore>()(
  immer((set) => ({
    ...initialState,

    startGame: () =>
      set((state) => {
        state.isPlaying = true;
        state.isPaused = false;
      }),

    pauseGame: () =>
      set((state) => {
        state.isPaused = true;
      }),

    resumeGame: () =>
      set((state) => {
        state.isPaused = false;
      }),

    advanceTime: (hours: number) =>
      set((state) => {
        state.currentTime += hours;

        // If we've passed midnight, advance to the next day
        if (state.currentTime >= HOURS_PER_DAY) {
          state.currentTime = state.currentTime % HOURS_PER_DAY;
          state.currentDay += 1;

          // Check if we need to change season
          if (state.currentDay > DAYS_PER_SEASON) {
            state.currentDay = 1;
            const seasons: Season[] = ['spring', 'summer', 'fall', 'winter'];
            const currentIndex = seasons.indexOf(state.currentSeason);
            state.currentSeason = seasons[(currentIndex + 1) % seasons.length];
          }

          // Random weather change each day
          const weatherOptions: GameState['weather'][] = ['sunny', 'cloudy', 'rainy'];
          if (state.currentSeason === 'winter') {
            weatherOptions.push('snowy');
          }
          state.weather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
        }
      }),

    advanceDay: () =>
      set((state) => {
        state.currentDay += 1;
        state.currentTime = 6; // Reset to morning

        // Check if we need to change season
        if (state.currentDay > DAYS_PER_SEASON) {
          state.currentDay = 1;
          const seasons: Season[] = ['spring', 'summer', 'fall', 'winter'];
          const currentIndex = seasons.indexOf(state.currentSeason);
          state.currentSeason = seasons[(currentIndex + 1) % seasons.length];
        }

        // Random weather change
        const weatherOptions: GameState['weather'][] = ['sunny', 'cloudy', 'rainy'];
        if (state.currentSeason === 'winter') {
          weatherOptions.push('snowy');
        }
        state.weather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
      }),

    changeSeason: (season: Season) =>
      set((state) => {
        state.currentSeason = season;
        state.currentDay = 1;
      }),

    setWeather: (weather: GameState['weather']) =>
      set((state) => {
        state.weather = weather;
      }),

    resetGame: () =>
      set((state) => {
        Object.assign(state, initialState);
      }),
  }))
);
