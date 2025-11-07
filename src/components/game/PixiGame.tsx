import { useEffect, useRef } from 'react';
import { Application, Container, Graphics, Text, TextStyle, Sprite as PixiSprite } from 'pixi.js';
import { gameLoop } from '../../game/engine/GameLoop';
import { timeSystem } from '../../game/systems/TimeSystem';
import { inputSystem } from '../../game/systems/InputSystem';
import { interactionSystem } from '../../game/systems/InteractionSystem';
import { ParticleSystem } from '../../game/systems/ParticleSystem';
import { spriteLoader } from '../../game/utils/SpriteLoader';
import { useGameStore } from '../../store/gameStore';
import { useFarmStore } from '../../store/farmStore';
import { PlayerAction } from '../../types/game';

const TILE_SIZE = 32;
const GRID_SIZE = 40;
const PLAYER_SPEED = 150; // pixels per second

export function PixiGame() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const playerSpriteRef = useRef<Graphics | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    let isMounted = true;
    let isFullyInitialized = false;
    let app: Application | null = null;
    let unsubscribeUpdate: (() => void) | null = null;
    let unsubscribeRender: (() => void) | null = null;

    // Initialize the app
    (async () => {
      try {
        // Create PixiJS application
        app = new Application();
        appRef.current = app;

        await app.init({
          width: window.innerWidth,
          height: window.innerHeight,
          backgroundColor: 0x87ceeb,
          antialias: true,
          resolution: window.devicePixelRatio || 1,
          autoDensity: true,
        });

        // Check if component is still mounted after async init
        if (!isMounted || !canvasRef.current) {
          // Don't destroy - just abandon the app, cleanup will handle it
          return;
        }

        canvasRef.current.appendChild(app.canvas);

        // Preload sprites before creating game objects
        console.log('Loading custom sprites...');
        await spriteLoader.preloadSprites(['player', 'tree', 'rock']).catch(err => {
          console.log('Some sprites failed to load, using default graphics');
        });

        // Create game world container
        const worldContainer = new Container();
        app.stage.addChild(worldContainer);

        // Create farm grid
        createFarmGrid(worldContainer);

        // Create crops (render first, below player)
        const cropsContainer = new Container();
        worldContainer.addChild(cropsContainer);

        // Create resources (render second, below player)
        const resourcesContainer = new Container();
        worldContainer.addChild(resourcesContainer);

        // Create player (render third, on top of crops and resources)
        const playerSprite = createPlayer();
        playerSpriteRef.current = playerSprite;
        worldContainer.addChild(playerSprite);

        // Create particles (render last, on top of everything)
        const particlesContainer = new Container();
        worldContainer.addChild(particlesContainer);
        const particleSystem = new ParticleSystem(particlesContainer);

        // Initialize some resources
        initializeResources();

        // Initialize input system
        inputSystem.init();

        // Setup game loop with unsubscribe functions
        unsubscribeUpdate = gameLoop.onUpdate((deltaTime) => {
          updateGame(deltaTime, worldContainer, cropsContainer, resourcesContainer, particleSystem);
        });

        unsubscribeRender = gameLoop.onRender((interpolation) => {
          renderGame(interpolation);
        });

        // Start game loop
        gameLoop.start();

        // Mark as fully initialized
        isFullyInitialized = true;
      } catch (error) {
        console.error('Failed to initialize PixiJS:', error);
      }
    })();

    // Cleanup
    return () => {
      isMounted = false;

      // Unsubscribe from game loop callbacks
      if (unsubscribeUpdate) unsubscribeUpdate();
      if (unsubscribeRender) unsubscribeRender();

      gameLoop.stop();
      inputSystem.destroy();

      // Only destroy if fully initialized
      if (isFullyInitialized && app) {
        try {
          app.destroy(true, { children: true });
        } catch (error) {
          console.warn('Error during PixiJS cleanup:', error);
        }
      }

      appRef.current = null;
      playerSpriteRef.current = null;
    };
  }, []);

  const createFarmGrid = (container: Container) => {
    const gameStore = useGameStore.getState();
    const grid = gameStore.farmGrid;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        const tile = grid[row][col];
        const tileGraphic = new Graphics();

        // Draw tile based on type
        const color = getTileColor(tile.type);
        tileGraphic.rect(0, 0, TILE_SIZE, TILE_SIZE);
        tileGraphic.fill(color);
        tileGraphic.stroke({ width: 1, color: 0x88aa88 });

        tileGraphic.x = col * TILE_SIZE;
        tileGraphic.y = row * TILE_SIZE;

        container.addChild(tileGraphic);
      }
    }
  };

  const getTileColor = (type: string): number => {
    switch (type) {
      case 'grass':
        return 0x7ec850;
      case 'dirt':
        return 0x8b7355;
      case 'tilled':
        return 0x6b5344;
      case 'watered':
        return 0x5a4433;
      case 'path':
        return 0xc4a57b;
      case 'water':
        return 0x4a90e2;
      default:
        return 0x7ec850;
    }
  };

  const createPlayer = (): Container => {
    const gameStore = useGameStore.getState();
    const playerContainer = new Container();

    // Try to load custom sprite
    const customSprite = spriteLoader.createSprite('player');

    if (customSprite) {
      // Use custom sprite (SVG is 64x64, scale down to ~48px for display)
      customSprite.anchor.set(0.5, 0.5);
      customSprite.scale.set(0.75); // 64 * 0.75 = 48px
      playerContainer.addChild(customSprite);
    } else {
      // Fallback to default graphics
      const player = new Graphics();

      // Draw a simple character (Sasquatch-style rounded shape)
      // Body
      player.circle(0, 0, 16);
      player.fill(0x8b4513);

      // Head
      player.circle(0, -20, 12);
      player.fill(0xa0522d);

      // Eyes
      player.circle(-5, -22, 3);
      player.fill(0x000000);
      player.circle(5, -22, 3);
      player.fill(0x000000);

      // Nose
      player.circle(0, -18, 2);
      player.fill(0x000000);

      playerContainer.addChild(player);
    }

    playerContainer.x = gameStore.player.position.x;
    playerContainer.y = gameStore.player.position.y;

    return playerContainer;
  };

  const initializeResources = () => {
    const farmStore = useFarmStore.getState();

    // Add trees - spread across the larger 40x40 grid
    const treePositions = [
      { row: 3, col: 3 }, { row: 3, col: 36 }, { row: 36, col: 3 }, { row: 36, col: 36 },
      { row: 10, col: 20 }, { row: 20, col: 10 }, { row: 20, col: 30 }, { row: 30, col: 20 },
      { row: 15, col: 15 }, { row: 25, col: 25 }, { row: 8, col: 28 }, { row: 28, col: 8 },
    ];

    treePositions.forEach(pos => {
      farmStore.placeResource('wood' as any, pos);
    });

    // Add rocks - spread across the larger grid
    const rockPositions = [
      { row: 5, col: 15 }, { row: 15, col: 5 }, { row: 25, col: 15 }, { row: 15, col: 25 },
      { row: 32, col: 12 }, { row: 12, col: 32 }, { row: 20, col: 20 },
    ];

    rockPositions.forEach(pos => {
      farmStore.placeResource('stone' as any, pos);
    });
  };

  const updateGame = (deltaTime: number, worldContainer: Container, cropsContainer: Container, resourcesContainer: Container, particleSystem: ParticleSystem) => {
    const gameStore = useGameStore.getState();

    if (gameStore.paused) return;

    // Update time system
    timeSystem.update(deltaTime);

    // Update player movement
    updatePlayerMovement(deltaTime);

    // Update crops rendering
    updateCropsRendering(cropsContainer);

    // Update resources rendering
    updateResourcesRendering(resourcesContainer);

    // Update particles
    particleSystem.update(deltaTime);

    // Handle interactions
    handleInteractions(particleSystem);
  };

  const updatePlayerMovement = (deltaTime: number) => {
    const direction = inputSystem.getMovementDirection();
    const gameStore = useGameStore.getState();

    if (direction.x !== 0 || direction.y !== 0) {
      const speed = PLAYER_SPEED * (deltaTime / 1000);
      const newX = gameStore.player.position.x + direction.x * speed;
      const newY = gameStore.player.position.y + direction.y * speed;

      // Simple boundary check
      const maxX = GRID_SIZE * TILE_SIZE;
      const maxY = GRID_SIZE * TILE_SIZE;
      const clampedX = Math.max(16, Math.min(maxX - 16, newX));
      const clampedY = Math.max(16, Math.min(maxY - 16, newY));

      gameStore.setPlayerPosition(clampedX, clampedY);
      gameStore.setPlayerAction(PlayerAction.Walking);

      // Update sprite position
      if (playerSpriteRef.current) {
        playerSpriteRef.current.x = clampedX;
        playerSpriteRef.current.y = clampedY;
      }

      // Set direction
      if (Math.abs(direction.x) > Math.abs(direction.y)) {
        gameStore.setPlayerDirection(direction.x > 0 ? 'right' : 'left');
      } else {
        gameStore.setPlayerDirection(direction.y > 0 ? 'down' : 'up');
      }
    } else {
      gameStore.setPlayerAction(PlayerAction.Idle);
    }
  };

  const updateCropsRendering = (cropsContainer: Container) => {
    const farmStore = useFarmStore.getState();

    // Clear existing crop sprites
    cropsContainer.removeChildren();

    // Render all crops
    farmStore.crops.forEach(crop => {
      const x = crop.position.col * TILE_SIZE + TILE_SIZE / 2;
      const y = crop.position.row * TILE_SIZE + TILE_SIZE / 2;

      // Try to load custom sprite based on crop type and stage
      const spriteType = `${crop.type}_${crop.stage}` as any;
      const customSprite = spriteLoader.createSprite(spriteType);

      if (customSprite) {
        // Use custom sprite (SVG is 64x64, scale to ~38px for display)
        customSprite.anchor.set(0.5, 0.5);
        customSprite.scale.set(0.6); // 64 * 0.6 = ~38px
        customSprite.x = x;
        customSprite.y = y;
        cropsContainer.addChild(customSprite);
      } else {
        // Fallback to default graphics
        const cropGraphic = new Graphics();

        // Draw crop based on stage
        const color = getCropColor(crop.stage);
        const size = getCropSize(crop.stage);

        cropGraphic.circle(0, 0, size);
        cropGraphic.fill(color);

        cropGraphic.x = x;
        cropGraphic.y = y;

        cropsContainer.addChild(cropGraphic);
      }
    });
  };

  const getCropColor = (stage: string): number => {
    switch (stage) {
      case 'seed':
        return 0x8b7355;
      case 'sprout':
        return 0x90ee90;
      case 'growing':
        return 0x32cd32;
      case 'mature':
        return 0x228b22;
      case 'harvestable':
        return 0xffd700;
      default:
        return 0x808080;
    }
  };

  const getCropSize = (stage: string): number => {
    switch (stage) {
      case 'seed':
        return 3;
      case 'sprout':
        return 5;
      case 'growing':
        return 7;
      case 'mature':
        return 9;
      case 'harvestable':
        return 11;
      default:
        return 5;
    }
  };

  const updateResourcesRendering = (resourcesContainer: Container) => {
    const farmStore = useFarmStore.getState();

    // Clear existing resource sprites
    resourcesContainer.removeChildren();

    // Render all resources
    farmStore.resources.forEach(resource => {
      const x = resource.position.col * TILE_SIZE + TILE_SIZE / 2;
      const y = resource.position.row * TILE_SIZE + TILE_SIZE / 2;

      // Try to load custom sprite
      const spriteType = resource.type === 'wood' ? 'tree' : 'rock';
      const customSprite = spriteLoader.createSprite(spriteType);

      if (customSprite) {
        // Use custom sprite (SVG is 64x64, scale to ~48px for display)
        customSprite.anchor.set(0.5, 0.5);
        customSprite.scale.set(0.75); // 64 * 0.75 = 48px
        customSprite.x = x;
        customSprite.y = y;
        resourcesContainer.addChild(customSprite);
      } else {
        // Fallback to default graphics
        const resourceGraphic = new Graphics();

        if (resource.type === 'wood') {
          // Draw a tree
          // Trunk
          resourceGraphic.rect(-4, 0, 8, 16);
          resourceGraphic.fill(0x8b4513);

          // Foliage (3 circles for a simple tree)
          resourceGraphic.circle(-6, -8, 8);
          resourceGraphic.fill(0x228b22);
          resourceGraphic.circle(6, -8, 8);
          resourceGraphic.fill(0x228b22);
          resourceGraphic.circle(0, -14, 10);
          resourceGraphic.fill(0x2e8b57);
        } else if (resource.type === 'stone') {
          // Draw a rock
          resourceGraphic.circle(0, 0, 10);
          resourceGraphic.fill(0x808080);
          resourceGraphic.circle(-3, -3, 6);
          resourceGraphic.fill(0x696969);
          resourceGraphic.circle(4, 2, 5);
          resourceGraphic.fill(0xa9a9a9);
        }

        resourceGraphic.x = x;
        resourceGraphic.y = y;

        resourcesContainer.addChild(resourceGraphic);
      }
    });
  };

  const handleInteractions = (particleSystem: ParticleSystem) => {
    // Handle planting, watering, harvesting with E key
    // Using a ref to track if E was pressed last frame to prevent spam
    const ePressed = inputSystem.isKeyPressed('e');
    if (ePressed) {
      const gameStore = useGameStore.getState();
      const player = gameStore.player;
      const action = gameStore.player.currentAction;

      // Emit particles based on action
      if (interactionSystem.interact()) {
        // Get player position for particles
        const px = player.position.x;
        const py = player.position.y;

        // Emit appropriate particles
        if (action === 'harvesting') {
          particleSystem.emitHarvest(px, py - 20);
        } else if (action === 'chopping') {
          particleSystem.emitWood(px, py - 20);
        } else if (action === 'mining') {
          particleSystem.emitStone(px, py - 20);
        } else if (action === 'watering') {
          particleSystem.emitWater(px, py - 20);
        }
      }
    }
  };

  const renderGame = (interpolation: number) => {
    // Smooth rendering with interpolation if needed
  };

  return <div ref={canvasRef} className="w-full h-full" />;
}

