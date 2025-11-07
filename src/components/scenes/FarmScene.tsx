import React, { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';
import { PixiGame } from '../../game/engine/PixiGame';
import { TileRenderer, CropRenderer, PlayerRenderer } from '../../game/engine/Renderer';
import { useFarmStore } from '../../store/farmStore';
import { usePlayerStore } from '../../store/playerStore';
import { GAME_CONFIG } from '../../game/config/gameData';

interface FarmSceneProps {
  game: PixiGame;
}

export const FarmScene: React.FC<FarmSceneProps> = ({ game }) => {
  const farmStore = useFarmStore();
  const playerStore = usePlayerStore();

  const tilesContainerRef = useRef<PIXI.Container | null>(null);
  const cropsContainerRef = useRef<PIXI.Container | null>(null);
  const playerSpriteRef = useRef<PIXI.Graphics | null>(null);
  const tileSpritesRef = useRef<Map<string, PIXI.Graphics>>(new Map());

  useEffect(() => {
    // Initialize the farm grid
    farmStore.initializeGrid();

    // Create containers for different layers
    const tilesContainer = new PIXI.Container();
    tilesContainer.zIndex = 0;
    tilesContainer.label = 'Tiles';

    const cropsContainer = new PIXI.Container();
    cropsContainer.zIndex = 1;
    cropsContainer.label = 'Crops';

    const entitiesContainer = new PIXI.Container();
    entitiesContainer.zIndex = 2;
    entitiesContainer.label = 'Entities';

    tilesContainerRef.current = tilesContainer;
    cropsContainerRef.current = cropsContainer;

    game.addToViewport(tilesContainer);
    game.addToViewport(cropsContainer);
    game.addToViewport(entitiesContainer);

    // Render all tiles
    renderTiles();

    // Create player sprite
    const playerSprite = PlayerRenderer.renderPlayer();
    playerSprite.position.set(
      playerStore.position.x * GAME_CONFIG.TILE_SIZE,
      playerStore.position.y * GAME_CONFIG.TILE_SIZE
    );
    playerSprite.zIndex = 10;
    playerSpriteRef.current = playerSprite;
    entitiesContainer.addChild(playerSprite);

    // Register update callback
    const updateCallback = (delta: number) => {
      updateScene(delta);
    };
    game.registerUpdateCallback(updateCallback);

    // Cleanup
    return () => {
      game.unregisterUpdateCallback(updateCallback);
      game.removeFromViewport(tilesContainer);
      game.removeFromViewport(cropsContainer);
      game.removeFromViewport(entitiesContainer);
      tilesContainer.destroy({ children: true });
      cropsContainer.destroy({ children: true });
      entitiesContainer.destroy({ children: true });
    };
  }, [game]);

  const renderTiles = () => {
    if (!tilesContainerRef.current) return;

    const { tiles } = farmStore;
    const tileSprites = tileSpritesRef.current;

    // Clear existing sprites
    tileSprites.forEach((sprite) => sprite.destroy());
    tileSprites.clear();
    tilesContainerRef.current.removeChildren();

    // Render each tile
    tiles.forEach((tile, key) => {
      const tileSprite = TileRenderer.renderTile(tile);
      tileSprite.position.set(
        tile.position.x * GAME_CONFIG.TILE_SIZE,
        tile.position.y * GAME_CONFIG.TILE_SIZE
      );
      tileSprite.eventMode = 'static';
      tileSprite.cursor = 'pointer';

      // Add click handler for tile interaction
      tileSprite.on('pointerdown', () => handleTileClick(tile.position));

      tileSprites.set(key, tileSprite);
      tilesContainerRef.current?.addChild(tileSprite);
    });
  };

  const updateScene = (_delta: number) => {
    // Update crops
    farmStore.updateCrops(Date.now());
    renderCrops();

    // Update player position
    if (playerSpriteRef.current) {
      playerSpriteRef.current.position.set(
        playerStore.position.x * GAME_CONFIG.TILE_SIZE,
        playerStore.position.y * GAME_CONFIG.TILE_SIZE
      );
    }

    // Update camera to follow player
    const playerScreenPos = {
      x: playerStore.position.x * GAME_CONFIG.TILE_SIZE,
      y: playerStore.position.y * GAME_CONFIG.TILE_SIZE,
    };

    const targetCameraX = game.app.screen.width / 2 - playerScreenPos.x * game.getZoom();
    const targetCameraY = game.app.screen.height / 2 - playerScreenPos.y * game.getZoom();

    const currentPos = game.getCameraPosition();
    const lerpFactor = 0.1;

    game.moveCamera(
      currentPos.x + (targetCameraX - currentPos.x) * lerpFactor,
      currentPos.y + (targetCameraY - currentPos.y) * lerpFactor
    );
  };

  const renderCrops = () => {
    if (!cropsContainerRef.current) return;

    // Clear existing crop sprites
    cropsContainerRef.current.removeChildren();

    // Render all crops
    farmStore.crops.forEach((crop) => {
      const cropSprite = CropRenderer.renderCrop(crop, Date.now());
      cropSprite.position.set(
        crop.position.x * GAME_CONFIG.TILE_SIZE,
        crop.position.y * GAME_CONFIG.TILE_SIZE
      );
      cropsContainerRef.current?.addChild(cropSprite);
    });
  };

  const handleTileClick = (position: { x: number; y: number }) => {
    console.log('Tile clicked:', position);

    const tile = farmStore.getTile(position);
    if (!tile) return;

    const { equippedTool } = playerStore;

    // Handle different tool actions
    if (equippedTool === 'hoe' && tile.type === 'grass') {
      // Till the soil
      farmStore.setTileType(position, 'tilled');
      playerStore.spendEnergy(2);
      renderTiles();
    } else if (equippedTool === 'wateringCan' && tile.type === 'tilled') {
      // Water the crop
      farmStore.waterCrop(position);
      playerStore.spendEnergy(1);
      renderTiles();
    } else if (tile.crop && tile.crop.isReady) {
      // Harvest the crop
      const harvestedCrop = farmStore.harvestCrop(position);
      if (harvestedCrop) {
        playerStore.addMoney(50); // Placeholder value
        playerStore.addExperience(5);
        renderTiles();
        renderCrops();
      }
    }
  };

  return null; // This component doesn't render any React elements
};
