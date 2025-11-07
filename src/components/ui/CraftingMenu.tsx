import { useState } from 'react';
import { useInventoryStore } from '../../store/inventoryStore';
import { CRAFTING_RECIPES } from '../../game/config/crafting';
import type { CraftingRecipe } from '../../types/game';

export function CraftingMenu() {
  const [selectedRecipe, setSelectedRecipe] = useState<CraftingRecipe | null>(null);
  const { hasItem, removeItem, addItem } = useInventoryStore();

  const canCraft = (recipe: CraftingRecipe): boolean => {
    return recipe.inputs.every(input => hasItem(input.itemId, input.quantity));
  };

  const handleCraft = (recipe: CraftingRecipe) => {
    if (!canCraft(recipe)) {
      alert('Not enough materials!');
      return;
    }

    // Remove input items
    let success = true;
    for (const input of recipe.inputs) {
      if (!removeItem(input.itemId, input.quantity)) {
        success = false;
        break;
      }
    }

    if (success) {
      // Add output item
      addItem(recipe.output.itemId, recipe.output.quantity);
      console.log(`Crafted ${recipe.name}!`);
    }
  };

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-h-[80vh] z-40"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="game-panel p-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold">🔨 Crafting Workshop</h2>
          <p className="text-sm text-gray-600">Create useful items from materials • Press C to close</p>
        </div>

        <div className="flex gap-4">
          {/* Recipe list */}
          <div className="flex-1 space-y-2 max-h-[450px] overflow-y-auto">
            {CRAFTING_RECIPES.map(recipe => {
              const craftable = canCraft(recipe);
              const isSelected = selectedRecipe?.id === recipe.id;

              return (
                <div
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-forest-500 bg-forest-50'
                      : 'border-gray-300 bg-white hover:border-forest-300'
                  } ${!craftable ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold">{recipe.name}</div>
                      <div className="text-xs text-gray-600">{recipe.description}</div>
                    </div>
                    {craftable && (
                      <span className="text-green-600 font-bold">✓</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recipe details */}
          <div className="w-80 bg-gray-50 rounded-lg p-4">
            {selectedRecipe ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{selectedRecipe.name}</h3>
                  <p className="text-sm text-gray-600">{selectedRecipe.description}</p>
                </div>

                <div>
                  <h4 className="font-bold mb-2">Required Materials:</h4>
                  <div className="space-y-1">
                    {selectedRecipe.inputs.map((input, idx) => {
                      const has = useInventoryStore.getState().getItemQuantity(input.itemId);
                      const enough = has >= input.quantity;

                      return (
                        <div
                          key={idx}
                          className={`flex justify-between text-sm ${
                            enough ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          <span>{input.itemId.replace('_', ' ')}</span>
                          <span>
                            {has}/{input.quantity}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold mb-2">Output:</h4>
                  <div className="bg-white p-2 rounded border-2 border-green-400">
                    <div className="flex justify-between">
                      <span>{selectedRecipe.output.itemId.replace('_', ' ')}</span>
                      <span className="font-bold">x{selectedRecipe.output.quantity}</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  ⏱️ Crafting time: {selectedRecipe.craftingTime}s
                </div>

                {selectedRecipe.requiredBuilding && (
                  <div className="text-sm text-orange-600">
                    🏠 Requires: {selectedRecipe.requiredBuilding}
                  </div>
                )}

                <button
                  onClick={() => handleCraft(selectedRecipe)}
                  disabled={!canCraft(selectedRecipe)}
                  className={`w-full py-3 rounded-lg font-bold transition-all ${
                    canCraft(selectedRecipe)
                      ? 'bg-green-500 hover:bg-green-600 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {canCraft(selectedRecipe) ? '🔨 Craft' : '❌ Missing Materials'}
                </button>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-20">
                Select a recipe to see details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

