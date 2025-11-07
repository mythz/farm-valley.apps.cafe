import React, { useEffect, useRef, useState } from 'react';
import { PixiGame } from '../../game/engine/PixiGame';
import { FarmScene } from '../scenes/FarmScene';
import { useGameStore } from '../../store/gameStore';
import { usePlayerStore } from '../../store/playerStore';

export const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<PixiGame | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const gameStore = useGameStore();
  const playerStore = usePlayerStore();

  useEffect(() => {
    if (!canvasRef.current) return;

    const pixiGame = new PixiGame(canvasRef.current);

    const initializeGame = async () => {
      try {
        await pixiGame.initialize();
        setGame(pixiGame);
        setIsLoading(false);

        // Start the game
        gameStore.startGame();
        pixiGame.start();

        console.log('Game initialized successfully');
      } catch (error) {
        console.error('Failed to initialize game:', error);
      }
    };

    initializeGame();

    // Handle keyboard input
    const handleKeyDown = (e: KeyboardEvent) => {
      const { position } = playerStore;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          playerStore.move({ x: position.x, y: Math.max(0, position.y - 1) });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          playerStore.move({ x: position.x, y: Math.min(23, position.y + 1) });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          playerStore.move({ x: Math.max(0, position.x - 1), y: position.y });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          playerStore.move({ x: Math.min(31, position.x + 1), y: position.y });
          break;
        case '1':
          playerStore.equipTool('hoe');
          break;
        case '2':
          playerStore.equipTool('wateringCan');
          break;
        case '3':
          playerStore.equipTool('axe');
          break;
        case '4':
          playerStore.equipTool('pickaxe');
          break;
        case '5':
          playerStore.equipTool('scythe');
          break;
        case ' ':
          // Spacebar to interact
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (pixiGame) {
        pixiGame.destroy();
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {isLoading && (
        <div className="loading-screen">
          <div className="flex flex-col items-center gap-4">
            <div className="loading-spinner" />
            <h2 className="text-3xl font-bold text-forest-800 font-game">
              Loading Farmville Valley...
            </h2>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="block w-full h-full" />
      {game && !isLoading && <FarmScene game={game} />}
    </div>
  );
};
