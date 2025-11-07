import * as PIXI from 'pixi.js';
import type { FarmTile, Crop } from '../../types/game';
import { GAME_CONFIG } from '../config/gameData';

// Sasquatch-style colors for different elements
const COLORS = {
  grass: 0x7ec850,
  grassDark: 0x6ab83f,
  soil: 0xa67c52,
  tilled: 0x8b6540,
  watered: 0x6d5230,
  path: 0xc9a663,
  water: 0x4a9eff,
  waterLight: 0x7dbfff,
  tree: 0x4a7c2f,
  treeTrunk: 0x6b4423,
  rock: 0x7d7d7d,
  rockHighlight: 0x9a9a9a,
  building: 0xd4a574,
  player: 0xff6b6b,
  playerOutline: 0x8b3a3a,
  seed: 0x8b4513,
  seedling: 0x90c850,
  growing: 0x7ec850,
  ripe: 0xffd700,
};

/**
 * Renders a single farm tile with Sasquatch-style graphics
 */
export class TileRenderer {
  static renderTile(tile: FarmTile): PIXI.Graphics {
    const graphics = new PIXI.Graphics();
    const size = GAME_CONFIG.TILE_SIZE;

    switch (tile.type) {
      case 'grass':
        this.drawGrassTile(graphics, size);
        break;
      case 'soil':
        this.drawSoilTile(graphics, size);
        break;
      case 'tilled':
        this.drawTilledSoil(graphics, size);
        break;
      case 'watered':
        this.drawWateredSoil(graphics, size);
        break;
      case 'path':
        this.drawPath(graphics, size);
        break;
      case 'water':
        this.drawWater(graphics, size);
        break;
      case 'tree':
        this.drawTree(graphics, size);
        break;
      case 'rock':
        this.drawRock(graphics, size);
        break;
      case 'building':
        this.drawBuilding(graphics, size);
        break;
      default:
        this.drawGrassTile(graphics, size);
    }

    return graphics;
  }

  private static drawGrassTile(graphics: PIXI.Graphics, size: number): void {
    // Base grass
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.grass);

    // Add some texture variation
    graphics.circle(size * 0.3, size * 0.3, 2);
    graphics.fill(COLORS.grassDark);
    graphics.circle(size * 0.7, size * 0.6, 2);
    graphics.fill(COLORS.grassDark);
  }

  private static drawSoilTile(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.soil);
  }

  private static drawTilledSoil(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.tilled);

    // Draw tilling lines
    graphics.moveTo(0, size * 0.33);
    graphics.lineTo(size, size * 0.33);
    graphics.moveTo(0, size * 0.66);
    graphics.lineTo(size, size * 0.66);
    graphics.stroke({ width: 1, color: COLORS.soil });
  }

  private static drawWateredSoil(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.watered);

    // Draw tilling lines with darker shade
    graphics.moveTo(0, size * 0.33);
    graphics.lineTo(size, size * 0.33);
    graphics.moveTo(0, size * 0.66);
    graphics.lineTo(size, size * 0.66);
    graphics.stroke({ width: 1, color: COLORS.tilled });
  }

  private static drawPath(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.path);

    // Add some stones
    graphics.circle(size * 0.2, size * 0.3, 2);
    graphics.fill(COLORS.rock);
    graphics.circle(size * 0.7, size * 0.7, 2);
    graphics.fill(COLORS.rock);
  }

  private static drawWater(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.water);

    // Add wavy lines for water effect
    graphics.moveTo(0, size * 0.3);
    graphics.bezierCurveTo(
      size * 0.25, size * 0.25,
      size * 0.5, size * 0.35,
      size, size * 0.3
    );
    graphics.stroke({ width: 1, color: COLORS.waterLight, alpha: 0.6 });
  }

  private static drawTree(graphics: PIXI.Graphics, size: number): void {
    // Draw grass base
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.grass);

    // Draw trunk
    const trunkWidth = size * 0.2;
    const trunkHeight = size * 0.4;
    graphics.rect(
      size / 2 - trunkWidth / 2,
      size - trunkHeight,
      trunkWidth,
      trunkHeight
    );
    graphics.fill(COLORS.treeTrunk);

    // Draw leafy top (3 circles for Sasquatch style)
    const leafRadius = size * 0.25;
    graphics.circle(size / 2, size * 0.3, leafRadius);
    graphics.fill(COLORS.tree);
    graphics.circle(size / 2 - leafRadius * 0.7, size * 0.4, leafRadius * 0.8);
    graphics.fill(COLORS.tree);
    graphics.circle(size / 2 + leafRadius * 0.7, size * 0.4, leafRadius * 0.8);
    graphics.fill(COLORS.tree);
  }

  private static drawRock(graphics: PIXI.Graphics, size: number): void {
    // Draw grass base
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.grass);

    // Draw rock (irregular polygon for hand-drawn feel)
    const centerX = size / 2;
    const centerY = size / 2;
    const rockSize = size * 0.4;

    graphics.moveTo(centerX, centerY - rockSize);
    graphics.lineTo(centerX + rockSize * 0.8, centerY - rockSize * 0.3);
    graphics.lineTo(centerX + rockSize * 0.7, centerY + rockSize * 0.5);
    graphics.lineTo(centerX - rockSize * 0.6, centerY + rockSize * 0.6);
    graphics.lineTo(centerX - rockSize * 0.9, centerY);
    graphics.closePath();
    graphics.fill(COLORS.rock);

    // Add highlight
    graphics.circle(centerX - rockSize * 0.3, centerY - rockSize * 0.2, rockSize * 0.2);
    graphics.fill({ color: COLORS.rockHighlight, alpha: 0.5 });
  }

  private static drawBuilding(graphics: PIXI.Graphics, size: number): void {
    graphics.rect(0, 0, size, size);
    graphics.fill(COLORS.building);
  }
}

/**
 * Renders crops with different growth stages
 */
export class CropRenderer {
  static renderCrop(crop: Crop, currentTime: number): PIXI.Graphics {
    const graphics = new PIXI.Graphics();
    const size = GAME_CONFIG.TILE_SIZE;
    const centerX = size / 2;
    const centerY = size / 2;

    // Determine growth stage (0-5, where 5 is fully grown)
    const stage = Math.min(5, crop.currentStage);

    switch (stage) {
      case 0:
        // Seed
        this.drawSeed(graphics, centerX, centerY);
        break;
      case 1:
        // Seedling
        this.drawSeedling(graphics, centerX, centerY);
        break;
      case 2:
        // Young plant
        this.drawYoungPlant(graphics, centerX, centerY);
        break;
      case 3:
        // Growing
        this.drawGrowingPlant(graphics, centerX, centerY);
        break;
      case 4:
        // Nearly ripe
        this.drawNearlyRipePlant(graphics, centerX, centerY);
        break;
      case 5:
        // Fully ripe (ready to harvest)
        this.drawRipePlant(graphics, centerX, centerY);
        break;
    }

    // Add a subtle bounce animation if ready to harvest
    if (crop.isReady) {
      const bounce = Math.sin(currentTime / 200) * 2;
      graphics.position.y = bounce;
    }

    return graphics;
  }

  private static drawSeed(graphics: PIXI.Graphics, x: number, y: number): void {
    graphics.circle(x, y, 3);
    graphics.fill(COLORS.seed);
  }

  private static drawSeedling(graphics: PIXI.Graphics, x: number, y: number): void {
    // Small green sprout
    graphics.moveTo(x, y);
    graphics.lineTo(x - 2, y - 5);
    graphics.lineTo(x, y - 4);
    graphics.lineTo(x + 2, y - 5);
    graphics.lineTo(x, y);
    graphics.fill(COLORS.seedling);
  }

  private static drawYoungPlant(graphics: PIXI.Graphics, x: number, y: number): void {
    // Small plant with 2 leaves
    graphics.circle(x - 3, y - 3, 3);
    graphics.fill(COLORS.growing);
    graphics.circle(x + 3, y - 3, 3);
    graphics.fill(COLORS.growing);

    // Stem
    graphics.rect(x - 1, y - 6, 2, 6);
    graphics.fill(COLORS.seedling);
  }

  private static drawGrowingPlant(graphics: PIXI.Graphics, x: number, y: number): void {
    // Medium plant
    graphics.circle(x, y - 6, 5);
    graphics.fill(COLORS.growing);
    graphics.circle(x - 4, y - 3, 4);
    graphics.fill(COLORS.growing);
    graphics.circle(x + 4, y - 3, 4);
    graphics.fill(COLORS.growing);
  }

  private static drawNearlyRipePlant(graphics: PIXI.Graphics, x: number, y: number): void {
    // Large plant with hints of ripe color
    graphics.circle(x, y - 8, 6);
    graphics.fill(COLORS.growing);
    graphics.circle(x - 5, y - 4, 5);
    graphics.fill(COLORS.growing);
    graphics.circle(x + 5, y - 4, 5);
    graphics.fill(COLORS.growing);

    // Add some golden dots
    graphics.circle(x, y - 8, 2);
    graphics.fill(COLORS.ripe);
  }

  private static drawRipePlant(graphics: PIXI.Graphics, x: number, y: number): void {
    // Fully grown with golden color
    graphics.circle(x, y - 10, 7);
    graphics.fill(COLORS.ripe);
    graphics.circle(x - 6, y - 5, 6);
    graphics.fill(COLORS.ripe);
    graphics.circle(x + 6, y - 5, 6);
    graphics.fill(COLORS.ripe);

    // Add shine effect
    graphics.circle(x - 2, y - 10, 2);
    graphics.fill({ color: 0xffffff, alpha: 0.7 });
  }
}

/**
 * Renders the player character in Sasquatch style
 */
export class PlayerRenderer {
  static renderPlayer(): PIXI.Graphics {
    const graphics = new PIXI.Graphics();
    const size = GAME_CONFIG.TILE_SIZE;
    const centerX = size / 2;
    const centerY = size / 2;

    // Body (rounded rectangle)
    graphics.roundRect(centerX - 6, centerY - 2, 12, 16, 4);
    graphics.fill(COLORS.player);

    // Head (circle)
    graphics.circle(centerX, centerY - 6, 8);
    graphics.fill(COLORS.player);

    // Eyes (two small circles)
    graphics.circle(centerX - 3, centerY - 7, 2);
    graphics.fill(0x000000);
    graphics.circle(centerX + 3, centerY - 7, 2);
    graphics.fill(0x000000);

    // Simple smile
    graphics.arc(centerX, centerY - 5, 3, 0, Math.PI);
    graphics.stroke({ width: 1, color: 0x000000 });

    // Arms
    graphics.circle(centerX - 8, centerY + 2, 3);
    graphics.fill(COLORS.player);
    graphics.circle(centerX + 8, centerY + 2, 3);
    graphics.fill(COLORS.player);

    // Outline for definition
    graphics.circle(centerX, centerY - 6, 8);
    graphics.stroke({ width: 1, color: COLORS.playerOutline });

    return graphics;
  }
}
