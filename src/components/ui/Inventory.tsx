import { useInventoryStore } from '../../store/inventoryStore';

export function Inventory() {
  const { inventory, selectedSlot, selectSlot, sortInventory } = useInventoryStore();

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-h-[80vh] z-40"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="game-panel p-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold">🎒 Inventory</h2>
            <p className="text-sm text-gray-600">Click items to select • Press I to close</p>
          </div>
          <button
            onClick={sortInventory}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold"
          >
            📊 Sort
          </button>
        </div>

        <div className="grid grid-cols-9 gap-2">
          {Array.from({ length: 36 }).map((_, index) => {
            const item = inventory[index];
            const isSelected = selectedSlot === index;

            return (
              <div
                key={index}
                className={`inventory-slot ${isSelected ? 'selected' : ''}`}
                onClick={() => selectSlot(index)}
                title={item ? `${item.item.name} (${item.quantity})` : 'Empty'}
              >
                {item && (
                  <>
                    <div className="text-2xl">
                      {getItemEmoji(item.item.id)}
                    </div>
                    {item.quantity > 1 && (
                      <div className="item-quantity">{item.quantity}</div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {selectedSlot !== null && inventory[selectedSlot] && (
          <div className="mt-4 p-3 bg-gray-100 rounded-lg">
            <h3 className="font-bold text-lg">{inventory[selectedSlot].item.name}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {inventory[selectedSlot].item.description}
            </p>
            <div className="flex justify-between mt-2 text-sm">
              <span className="text-gray-700">
                Type: <span className="font-semibold capitalize">
                  {inventory[selectedSlot].item.type.replace('_', ' ')}
                </span>
              </span>
              <span className="text-yellow-600 font-bold">
                💰 {inventory[selectedSlot].item.value} coins
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function to get emoji for items (placeholder for actual icons)
function getItemEmoji(itemId: string): string {
  const emojiMap: Record<string, string> = {
    // Seeds
    carrot_seed: '🥕',
    corn_seed: '🌽',
    wheat_seed: '🌾',
    tomato_seed: '🍅',
    potato_seed: '🥔',
    strawberry_seed: '🍓',
    blueberry_seed: '🫐',
    pumpkin_seed: '🎃',
    mushroom_spore: '🍄',
    
    // Crops
    carrot: '🥕',
    corn: '🌽',
    wheat: '🌾',
    tomato: '🍅',
    potato: '🥔',
    strawberry: '🍓',
    blueberry: '🫐',
    pumpkin: '🎃',
    mushroom: '🍄',
    
    // Animal products
    egg: '🥚',
    milk: '🥛',
    wool: '🧶',
    rabbit_foot: '🐾',
    deer_antler: '🦌',
    
    // Resources
    wood: '🪵',
    stone: '🪨',
    iron_ore: '⛏️',
    gold_ore: '✨',
    clay: '🧱',
    fish: '🐟',
    wild_berries: '🫐',
    
    // Crafted items
    flour: '🌾',
    bread: '🍞',
    cheese: '🧀',
    cloth: '🧵',
    iron_bar: '⚙️',
    gold_bar: '🏆',
    fence_item: '🚧',
    berry_jam: '🍯',
    vegetable_soup: '🍲',
    fish_stew: '🥘',
  };

  return emojiMap[itemId] || '❓';
}

