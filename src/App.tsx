import { useEffect, useState } from 'react';
import { PixiGame } from './components/game/PixiGame';
import { HUD } from './components/ui/HUD';
import { Inventory } from './components/ui/Inventory';
import { Shop } from './components/ui/Shop';
import { CraftingMenu } from './components/ui/CraftingMenu';
import { HelpPanel } from './components/ui/HelpPanel';
import { Notifications, useNotificationStore } from './components/ui/Notifications';
import { useGameStore } from './store/gameStore';
import { inputSystem } from './game/systems/InputSystem';
import { saveService } from './services/SaveService';

function App() {
  const [activeDialog, setActiveDialog] = useState<'inventory' | 'shop' | 'crafting' | null>(null);
  const { paused, togglePause } = useGameStore();

  const toggleDialog = (dialog: 'inventory' | 'shop' | 'crafting') => {
    setActiveDialog(prev => prev === dialog ? null : dialog);
  };

  const closeDialog = () => {
    setActiveDialog(null);
  };

  useEffect(() => {
    // Setup keyboard shortcuts
    const unsubscribeI = inputSystem.on('keydown:i', () => {
      toggleDialog('inventory');
    });

    const unsubscribeP = inputSystem.on('keydown:p', () => {
      toggleDialog('shop');
    });

    const unsubscribeC = inputSystem.on('keydown:c', () => {
      toggleDialog('crafting');
    });

    const unsubscribeEsc = inputSystem.on('keydown:escape', () => {
      togglePause();
    });

    // Start auto-save
    saveService.startAutoSave();

    return () => {
      unsubscribeI();
      unsubscribeP();
      unsubscribeC();
      unsubscribeEsc();
      saveService.stopAutoSave();
    };
  }, [togglePause]);

  const handleSave = () => {
    if (saveService.save()) {
      useNotificationStore.getState().addNotification('Game saved!', 'success');
    } else {
      useNotificationStore.getState().addNotification('Failed to save!', 'error');
    }
  };

  const handleLoad = () => {
    if (saveService.load()) {
      useNotificationStore.getState().addNotification('Game loaded!', 'success');
      window.location.reload(); // Reload to apply loaded state
    } else {
      useNotificationStore.getState().addNotification('No save data found!', 'warning');
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Game Canvas */}
      <PixiGame />

      {/* UI Overlay */}
      <HUD />
      <Notifications />

      {/* Dialog backdrop - click to close */}
      {activeDialog && (
        <div
          className="absolute inset-0 bg-black/30 z-35"
          onClick={closeDialog}
        />
      )}

      {/* Dialogs - centered on screen */}
      {activeDialog === 'inventory' && <Inventory />}
      {activeDialog === 'shop' && <Shop />}
      {activeDialog === 'crafting' && <CraftingMenu />}
      <HelpPanel />

      {/* Bottom button bar */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-none z-30">
        <div className="flex gap-3 pointer-events-auto">
          <button
            onClick={() => toggleDialog('inventory')}
            className={`game-button px-6 py-3 ${activeDialog === 'inventory' ? 'ring-4 ring-yellow-400' : ''}`}
            title="Toggle Inventory (I)"
          >
            🎒 Inventory (I)
          </button>
          <button
            onClick={() => toggleDialog('shop')}
            className={`game-button px-6 py-3 ${activeDialog === 'shop' ? 'ring-4 ring-yellow-400' : ''}`}
            title="Toggle Shop (P)"
          >
            🏪 Shop (P)
          </button>
          <button
            onClick={() => toggleDialog('crafting')}
            className={`game-button px-6 py-3 ${activeDialog === 'crafting' ? 'ring-4 ring-yellow-400' : ''}`}
            title="Toggle Crafting (C)"
          >
            🔨 Crafting (C)
          </button>
          <button
            onClick={togglePause}
            className="game-button px-6 py-3"
            title="Pause Menu (ESC)"
          >
            ⏸️ Menu (ESC)
          </button>
        </div>
      </div>

      {/* Pause overlay */}
      {paused && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="game-panel p-8 max-w-md">
            <h2 className="text-3xl font-bold mb-6 text-center">Game Paused</h2>

            <div className="space-y-2 text-sm text-left mb-6">
              <p><strong>Controls:</strong></p>
              <p>WASD / Arrow Keys - Move</p>
              <p>E - Interact / Plant / Harvest</p>
              <p>I - Toggle Inventory</p>
              <p>S - Toggle Shop</p>
              <p>C - Toggle Crafting</p>
              <p>ESC - Pause</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={togglePause}
                className="game-button w-full"
              >
                Resume Game
              </button>

              <button
                onClick={handleSave}
                className="w-full py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 font-bold"
              >
                💾 Save Game
              </button>

              <button
                onClick={handleLoad}
                className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold"
              >
                📂 Load Game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Welcome screen */}
      <WelcomeScreen />
    </div>
  );
}

function WelcomeScreen() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-forest-600 to-forest-800 flex items-center justify-center z-50">
      <div className="text-center text-white space-y-6 p-8">
        <h1 className="text-6xl font-bold mb-4 animate-bounce-slow">
          🌾 Farm Valley 🌾
        </h1>
        <p className="text-2xl mb-8">A Sasquatch-Style Farming Adventure</p>

        <div className="space-y-3 text-lg max-w-md mx-auto text-left bg-white/10 p-6 rounded-xl">
          <p className="font-bold text-yellow-300">🎮 How to Play:</p>
          <p>• Move with WASD or Arrow Keys</p>
          <p>• Press E to interact with crops and animals</p>
          <p>• Press I to open your inventory</p>
          <p>• Press S to visit the shop</p>
          <p>• Press C to open crafting menu</p>
          <p>• Plant seeds, water crops, and harvest!</p>
          <p>• Raise animals and collect their products</p>
          <p>• Craft items and explore the valley</p>
        </div>

        <button
          onClick={() => setShow(false)}
          className="game-button text-2xl px-8 py-4 mt-8"
        >
          🚜 Start Farming! 🚜
        </button>

        <p className="text-sm text-gray-300 mt-4">
          Press ESC anytime to pause and see controls
        </p>
      </div>
    </div>
  );
}

export default App;
