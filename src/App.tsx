import { Game } from './components/game/Game';
import { HUD } from './components/ui/HUD';
import { Inventory } from './components/ui/Inventory';
import { Shop } from './components/ui/Shop';

function App() {
  return (
    <div className="w-screen h-screen overflow-hidden bg-forest-100">
      {/* Main game canvas */}
      <Game />

      {/* UI Overlays */}
      <HUD />
      <Inventory />
      <Shop />

      {/* Welcome message */}
      <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 pointer-events-none z-40">
        <div className="speech-bubble pointer-events-auto">
          <p className="text-lg font-bold text-gray-800">
            Welcome to Farmville Valley! 🌾
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Use WASD or Arrow Keys to move • Press 1-5 to select tools • Click tiles to interact
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
