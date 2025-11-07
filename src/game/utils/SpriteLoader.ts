import { Texture, Sprite as PixiSprite, Assets } from 'pixi.js';
import { spriteAssets } from './SpriteAssets';

/**
 * SpriteLoader - Loads custom sprites from /src/assets/sprites folder
 * Falls back to default graphics if sprite not found
 */

export type SpriteType = 
  | 'player'
  | 'tree'
  | 'rock'
  | 'carrot_seed'
  | 'carrot_sprout'
  | 'carrot_growing'
  | 'carrot_mature'
  | 'carrot_harvestable'
  | 'corn_seed'
  | 'corn_sprout'
  | 'corn_growing'
  | 'corn_mature'
  | 'corn_harvestable'
  | 'wheat_seed'
  | 'wheat_sprout'
  | 'wheat_growing'
  | 'wheat_mature'
  | 'wheat_harvestable'
  | 'tomato_seed'
  | 'tomato_sprout'
  | 'tomato_growing'
  | 'tomato_mature'
  | 'tomato_harvestable'
  | 'potato_seed'
  | 'potato_sprout'
  | 'potato_growing'
  | 'potato_mature'
  | 'potato_harvestable'
  | 'strawberry_seed'
  | 'strawberry_sprout'
  | 'strawberry_growing'
  | 'strawberry_mature'
  | 'strawberry_harvestable';

class SpriteLoaderClass {
  private loadedSprites: Map<string, Texture> = new Map();
  private loadingPromises: Map<string, Promise<Texture | null>> = new Map();

  /**
   * Load a sprite from the assets folder
   * Returns null if sprite doesn't exist (caller should use fallback graphics)
   */
  async loadSprite(type: SpriteType): Promise<Texture | null> {
    // Check if already loaded
    if (this.loadedSprites.has(type)) {
      return this.loadedSprites.get(type)!;
    }

    // Check if already loading
    if (this.loadingPromises.has(type)) {
      return this.loadingPromises.get(type)!;
    }

    // Start loading
    const loadPromise = this.loadSpriteInternal(type);
    this.loadingPromises.set(type, loadPromise);

    const texture = await loadPromise;
    this.loadingPromises.delete(type);

    if (texture) {
      this.loadedSprites.set(type, texture);
    }

    return texture;
  }

  private async loadSpriteInternal(type: SpriteType): Promise<Texture | null> {
    try {
      // Look for the sprite in the imported assets
      const spriteDataUrl = spriteAssets[type];

      if (!spriteDataUrl) {
        console.log(`No sprite asset found for: ${type}, using default graphics`);
        return null;
      }

      console.log(`Loading sprite: ${type} from data URL`);

      // Add to PixiJS Assets cache first, then load
      const assetKey = `sprite_${type}`;
      Assets.add({ alias: assetKey, src: spriteDataUrl });

      // Load using Assets API
      const texture = await Assets.load<Texture>(assetKey);

      if (texture && texture.source) {
        console.log(`✓ Loaded custom sprite: ${type}`);
        return texture;
      } else {
        console.log(`Failed to load sprite: ${type} - texture invalid`);
        return null;
      }
    } catch (e) {
      console.log(`Failed to load sprite: ${type}`, e);
      return null;
    }
  }

  /**
   * Create a sprite from texture or return null if not loaded
   */
  createSprite(type: SpriteType): PixiSprite | null {
    const texture = this.loadedSprites.get(type);
    if (!texture) return null;

    const sprite = new PixiSprite(texture);
    return sprite;
  }

  /**
   * Check if a sprite is loaded
   */
  hasSprite(type: SpriteType): boolean {
    return this.loadedSprites.has(type);
  }

  /**
   * Preload multiple sprites
   */
  async preloadSprites(types: SpriteType[]): Promise<void> {
    await Promise.all(types.map(type => this.loadSprite(type)));
  }

  /**
   * Clear all loaded sprites
   */
  clear(): void {
    this.loadedSprites.clear();
    this.loadingPromises.clear();
  }
}

export const spriteLoader = new SpriteLoaderClass();

