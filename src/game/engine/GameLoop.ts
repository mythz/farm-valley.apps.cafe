/**
 * Core game loop that manages update cycles and timing
 */
export class GameLoop {
  private running: boolean = false;
  private lastTime: number = 0;
  private accumulator: number = 0;
  private readonly fixedTimeStep: number = 1000 / 60; // 60 FPS
  private animationFrameId: number | null = null;
  
  private updateCallbacks: ((deltaTime: number) => void)[] = [];
  private renderCallbacks: ((interpolation: number) => void)[] = [];

  constructor() {
    this.loop = this.loop.bind(this);
  }

  /**
   * Start the game loop
   */
  start(): void {
    if (this.running) return;
    
    this.running = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    this.animationFrameId = requestAnimationFrame(this.loop);
  }

  /**
   * Stop the game loop
   */
  stop(): void {
    this.running = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  /**
   * Main game loop using fixed time step
   */
  private loop(currentTime: number): void {
    if (!this.running) return;

    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;
    this.accumulator += deltaTime;

    // Update with fixed time step
    while (this.accumulator >= this.fixedTimeStep) {
      this.update(this.fixedTimeStep);
      this.accumulator -= this.fixedTimeStep;
    }

    // Render with interpolation
    const interpolation = this.accumulator / this.fixedTimeStep;
    this.render(interpolation);

    this.animationFrameId = requestAnimationFrame(this.loop);
  }

  /**
   * Update game state
   */
  private update(deltaTime: number): void {
    this.updateCallbacks.forEach(callback => callback(deltaTime));
  }

  /**
   * Render game
   */
  private render(interpolation: number): void {
    this.renderCallbacks.forEach(callback => callback(interpolation));
  }

  /**
   * Register an update callback
   */
  onUpdate(callback: (deltaTime: number) => void): () => void {
    this.updateCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.updateCallbacks.indexOf(callback);
      if (index > -1) {
        this.updateCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Register a render callback
   */
  onRender(callback: (interpolation: number) => void): () => void {
    this.renderCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.renderCallbacks.indexOf(callback);
      if (index > -1) {
        this.renderCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Check if loop is running
   */
  isRunning(): boolean {
    return this.running;
  }
}

// Singleton instance
export const gameLoop = new GameLoop();

