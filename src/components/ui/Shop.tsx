
import { useGameStore } from '../../store/gameStore';
import { useInventoryStore } from '../../store/inventoryStore';
import { ITEMS } from '../../game/config/items';

const SHOP_ITEMS = [
  'carrot_seed',
  'corn_seed',
  'wheat_seed',
  'tomato_seed',
  'potato_seed',
  'strawberry_seed',
  'blueberry_seed',
  'pumpkin_seed',
  'mushroom_spore',
];

export function Shop() {
  const { player, spendCoins } = useGameStore();
  const { addItem } = useInventoryStore();

  const handleBuy = (itemId: string) => {
    const item = ITEMS[itemId];
    if (!item) return;

    if (spendCoins(item.value)) {
      if (addItem(itemId, 1)) {
        console.log(`Bought ${item.name}`);
      } else {
        // Refund if inventory full
        useGameStore.getState().addCoins(item.value);
        alert('Inventory full!');
      }
    } else {
      alert('Not enough coins!');
    }
  };

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] max-h-[80vh] z-40"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="game-panel p-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold">🏪 General Store</h2>
          <p className="text-sm text-gray-600">Buy seeds and supplies • Press P to close</p>
        </div>

        <div className="mb-4 p-3 bg-yellow-100 rounded-lg border-2 border-yellow-400">
          <div className="flex items-center gap-2 text-yellow-800 font-bold">
            <span className="text-xl">💰</span>
            <span>Your coins: {player.coins}</span>
          </div>
        </div>

        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {SHOP_ITEMS.map(itemId => {
            const item = ITEMS[itemId];
            if (!item) return null;

            const canAfford = player.coins >= item.value;

            return (
              <div
                key={itemId}
                className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-gray-300 hover:border-forest-400 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{getItemEmoji(itemId)}</div>
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-xs text-gray-600">{item.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-yellow-600 font-bold">
                    💰 {item.value}
                  </div>
                  <button
                    onClick={() => handleBuy(itemId)}
                    disabled={!canAfford}
                    className={`px-4 py-2 rounded font-bold transition-all ${
                      canAfford
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Buy
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function getItemEmoji(itemId: string): string {
  const emojiMap: Record<string, string> = {
    carrot_seed: '🥕',
    corn_seed: '🌽',
    wheat_seed: '🌾',
    tomato_seed: '🍅',
    potato_seed: '🥔',
    strawberry_seed: '🍓',
    blueberry_seed: '🫐',
    pumpkin_seed: '🎃',
    mushroom_spore: '🍄',
  };
  return emojiMap[itemId] || '❓';
}

