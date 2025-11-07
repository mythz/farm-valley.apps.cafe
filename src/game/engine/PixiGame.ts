import * as PIXI from 'pixi.js';
import { GAME_CONFIG } from '../config/gameData';

export class PixiGame {
  public app!: PIXI.Application;
  public viewport!: PIXI.Container;
  private canvas: HTMLCanvasElement;
  private isRunning: boolean = false;
  private lastFrameTime: number = 0;
  private updateCallbacks: Array<(delta: number) => void> = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  async initialize(): Promise<void> {
    try {
      // Create and initialize PIXI Application
      this.app = new PIXI.Application();

      await this.app.init({
        canvas: this.canvas,
        width: window.innerWidth,
        height: window.innerHeight,
        background: 0x7ec850, // Grass green
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
        antialias: false, // Keep it crisp for the hand-drawn style
      });

      // Create viewport container for camera control
      this.viewport = new PIXI.Container();
      this.viewport.sortableChildren = true;

      // Add viewport to stage
      this.app.stage.addChild(this.viewport);

      // Center viewport
      this.centerViewport();

      // Handle window resize
      window.addEventListener('resize', this.handleResize.bind(this));

      console.log('PixiGame initialized successfully');
    } catch (error) {
      console.error('Failed to initialize PixiJS:', error);
      throw error;
    }
  }

  private handleResize(): void {
    if (this.app && this.app.renderer) {
      this.app.renderer.resize(window.innerWidth, window.innerHeight);
      this.centerViewport();
    }
  }

  private centerViewport(): void {
    if (!this.app || !this.viewport) return;

    // Center the viewport on the farm
    const gridWidth = GAME_CONFIG.GRID_WIDTH * GAME_CONFIG.TILE_SIZE;
    const gridHeight = GAME_CONFIG.GRID_HEIGHT * GAME_CONFIG.TILE_SIZE;

    this.viewport.position.set(
      this.app.screen.width / 2 - gridWidth / 2,
      this.app.screen.height / 2 - gridHeight / 2
    );
  }

  start(): void {
    if (!this.isRunning && this.app) {
      this.isRunning = true;
      this.lastFrameTime = Date.now();
      this.app.ticker.add(this.update, this);
      console.log('PixiGame started');
    }
  }

  stop(): void {
    if (this.isRunning && this.app) {
      this.isRunning = false;
      this.app.ticker.remove(this.update, this);
      console.log('PixiGame stopped');
    }
  }

  private update(): void {
    if (!this.isRunning) return;

    const currentTime = Date.now();
    const delta = currentTime - this.lastFrameTime;
    this.lastFrameTime = currentTime;

    // Call all registered update callbacks
    for (const callback of this.updateCallbacks) {
      callback(delta);
    }
  }

  registerUpdateCallback(callback: (delta: number) => void): void {
    this.updateCallbacks.push(callback);
  }

  unregisterUpdateCallback(callback: (delta: number) => void): void {
    const index = this.updateCallbacks.indexOf(callback);
    if (index !== -1) {
      this.updateCallbacks.splice(index, 1);
    }
  }

  addToViewport(displayObject: PIXI.Container): void {
    if (this.viewport) {
      this.viewport.addChild(displayObject);
    }
  }

  removeFromViewport(displayObject: PIXI.Container): void {
    if (this.viewport) {
      this.viewport.removeChild(displayObject);
    }
  }

  setZoom(zoom: number): void {
    if (!this.viewport) return;

    const clampedZoom = Math.max(
      GAME_CONFIG.ZOOM_MIN,
      Math.min(GAME_CONFIG.ZOOM_MAX, zoom)
    );
    this.viewport.scale.set(clampedZoom);
    this.centerViewport();
  }

  getZoom(): number {
    return this.viewport?.scale.x || 1;
  }

  zoomIn(amount: number = 0.1): void {
    this.setZoom(this.getZoom() + amount);
  }

  zoomOut(amount: number = 0.1): void {
    this.setZoom(this.getZoom() - amount);
  }

  moveCamera(x: number, y: number): void {
    if (this.viewport) {
      this.viewport.position.set(x, y);
    }
  }

  getCameraPosition(): { x: number; y: number } {
    return {
      x: this.viewport?.position.x || 0,
      y: this.viewport?.position.y || 0,
    };
  }

  screenToWorld(screenX: number, screenY: number): { x: number; y: number } {
    if (!this.viewport) return { x: 0, y: 0 };

    const scale = this.viewport.scale.x;
    const worldX = (screenX - this.viewport.position.x) / scale;
    const worldY = (screenY - this.viewport.position.y) / scale;
    return { x: worldX, y: worldY };
  }

  worldToScreen(worldX: number, worldY: number): { x: number; y: number } {
    if (!this.viewport) return { x: 0, y: 0 };

    const scale = this.viewport.scale.x;
    const screenX = worldX * scale + this.viewport.position.x;
    const screenY = worldY * scale + this.viewport.position.y;
    return { x: screenX, y: screenY };
  }

  destroy(): void {
    this.stop();
    window.removeEventListener('resize', this.handleResize.bind(this));
    this.updateCallbacks = [];
    if (this.app) {
      this.app.destroy(true, { children: true, texture: true });
    }
    console.log('PixiGame destroyed');
  }
}
