import { useGameStore } from '../../store/gameStore';
import { useFarmStore } from '../../store/farmStore';

/**
 * Manages in-game time progression
 */
export class TimeSystem {
  private timeScale: number = 60; // 1 real second = 60 game seconds (1 minute)
  private accumulator: number = 0;
  private lastDay: number = 1;

  /**
   * Update time based on delta time
   */
  update(deltaTime: number): void {
    const gameStore = useGameStore.getState();
    
    if (gameStore.paused) return;

    // Accumulate time in milliseconds
    this.accumulator += deltaTime;

    // Convert to game minutes
    const gameMinutes = (this.accumulator / 1000) * this.timeScale;

    if (gameMinutes >= 1) {
      const minutesToAdvance = Math.floor(gameMinutes);
      this.accumulator -= (minutesToAdvance / this.timeScale) * 1000;

      // Advance game time
      gameStore.advanceTime(minutesToAdvance);

      // Check for new day
      const currentDay = useGameStore.getState().time.day;
      if (currentDay !== this.lastDay) {
        this.onNewDay();
        this.lastDay = currentDay;
      }
    }
  }

  /**
   * Handle new day events
   */
  private onNewDay(): void {
    const farmStore = useFarmStore.getState();
    const gameStore = useGameStore.getState();

    // Update crop growth
    farmStore.updateCropGrowth(gameStore.time.day);

    // Update animals
    farmStore.updateAnimals();

    // Restore player energy
    gameStore.restoreEnergy(100);

    console.log(`New day: Day ${gameStore.time.day}, ${gameStore.time.season}`);
  }

  /**
   * Set time scale (how fast game time passes)
   */
  setTimeScale(scale: number): void {
    this.timeScale = Math.max(1, scale);
  }

  /**
   * Get current time scale
   */
  getTimeScale(): number {
    return this.timeScale;
  }
}

export const timeSystem = new TimeSystem();

