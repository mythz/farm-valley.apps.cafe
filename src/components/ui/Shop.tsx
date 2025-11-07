import React, { useState } from 'react';
import { usePlayerStore } from '../../store/playerStore';
import { useInventoryStore } from '../../store/inventoryStore';
import { ITEMS_DATA, CROPS_DATA } from '../../game/config/gameData';

export const Shop: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'seeds' | 'items'>('seeds');
  const { money, spendMoney } = usePlayerStore();
  const { addItem } = useInventoryStore();

  const handlePurchase = (itemId: string, price: number) => {
    if (money >= price) {
      const item = ITEMS_DATA[itemId];
      if (item && spendMoney(price)) {
        addItem(item, 1);
        console.log(`Purchased ${item.name}`);
      }
    } else {
      console.log('Not enough money!');
    }
  };

  if (!isOpen) {
    return (
      <button
        className="fixed top-36 right-4 game-button z-50"
        onClick={() => setIsOpen(true)}
      >
        🏪 Shop
      </button>
    );
  }

  const seedItems = [
    { id: 'carrotSeed', price: CROPS_DATA.carrot.seedPrice },
    { id: 'cornSeed', price: CROPS_DATA.corn.seedPrice },
    { id: 'wheatSeed', price: CROPS_DATA.wheat.seedPrice },
    { id: 'berrySeed', price: CROPS_DATA.berry.seedPrice },
    { id: 'mushroomSpore', price: CROPS_DATA.mushroom.seedPrice },
    { id: 'tomatoSeed', price: CROPS_DATA.tomato.seedPrice },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="game-panel max-w-3xl w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-amber-900 font-game">Pierre's Shop</h2>
          <button
            className="text-4xl text-amber-900 hover:text-amber-700 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Player money */}
        <div className="hud-counter mb-4 inline-flex">
          <span className="text-xl">💰</span>
          <span>{money}g</span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            className={`game-button ${selectedTab === 'seeds' ? 'bg-green-600' : ''}`}
            onClick={() => setSelectedTab('seeds')}
          >
            🌱 Seeds
          </button>
          <button
            className={`game-button ${selectedTab === 'items' ? 'bg-green-600' : ''}`}
            onClick={() => setSelectedTab('items')}
          >
            📦 Items
          </button>
        </div>

        {/* Shop items */}
        <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {selectedTab === 'seeds' &&
            seedItems.map(({ id, price }) => {
              const item = ITEMS_DATA[id];
              if (!item) return null;

              return (
                <div key={id} className="game-panel bg-amber-50">
                  <div className="flex items-center gap-3">
                    <div className="text-5xl">🌱</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-amber-900">{item.name}</h3>
                      <p className="text-xs text-amber-700">{item.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-green-700">{price}g</span>
                        <button
                          className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-bold"
                          onClick={() => handlePurchase(id, price)}
                          disabled={money < price}
                        >
                          Buy
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          {selectedTab === 'items' && (
            <div className="col-span-2 text-center text-amber-700 py-8">
              <p className="text-xl">🚧 Coming Soon! 🚧</p>
              <p className="text-sm mt-2">More items will be available here.</p>
            </div>
          )}
        </div>

        <div className="mt-4 text-center border-t-4 border-amber-700 pt-4">
          <p className="text-sm text-amber-700">
            "Welcome to my shop! Buy seeds, plant them, and watch your farm grow!" - Pierre
          </p>
        </div>
      </div>
    </div>
  );
};
