import React, { useState } from 'react';
import { useInventoryStore } from '../../store/inventoryStore';

export const Inventory: React.FC = () => {
  const { slots, selectedSlot, selectSlot } = useInventoryStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        className="fixed top-20 right-4 game-button z-50"
        onClick={() => setIsOpen(true)}
      >
        🎒 Inventory
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="game-panel max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-amber-900 font-game">Inventory</h2>
          <button
            className="text-4xl text-amber-900 hover:text-amber-700 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2 mb-4">
          {slots.map((slot, index) => (
            <div
              key={index}
              className={`inventory-slot relative ${selectedSlot === index ? 'active' : ''}`}
              onClick={() => selectSlot(index)}
            >
              {slot.item ? (
                <>
                  <div className="text-3xl">
                    {/* Placeholder icons based on item type */}
                    {slot.item.type === 'seed' && '🌱'}
                    {slot.item.type === 'carrot' && '🥕'}
                    {slot.item.type === 'corn' && '🌽'}
                    {slot.item.type === 'wheat' && '🌾'}
                    {slot.item.type === 'berry' && '🫐'}
                    {slot.item.type === 'mushroom' && '🍄'}
                    {slot.item.type === 'tomato' && '🍅'}
                    {slot.item.type === 'wood' && '🪵'}
                    {slot.item.type === 'stone' && '🪨'}
                    {slot.item.type === 'product' && '📦'}
                    {slot.item.type === 'tool' && '🔧'}
                  </div>
                  <span className="absolute bottom-0 right-0 bg-amber-900 text-white text-xs px-1 rounded">
                    {slot.quantity}
                  </span>
                </>
              ) : (
                <span className="text-gray-400 text-2xl">•</span>
              )}
            </div>
          ))}
        </div>

        {/* Item details */}
        {slots[selectedSlot]?.item && (
          <div className="border-t-4 border-amber-700 pt-4">
            <h3 className="text-xl font-bold text-amber-900 mb-2">
              {slots[selectedSlot].item!.name}
            </h3>
            <p className="text-amber-800 mb-2">{slots[selectedSlot].item!.description}</p>
            <div className="flex gap-4 text-sm text-amber-800">
              <span>Quantity: {slots[selectedSlot].quantity}</span>
              <span>Value: {slots[selectedSlot].item!.value}g</span>
            </div>
          </div>
        )}

        <div className="mt-4 text-center">
          <p className="text-sm text-amber-700">
            Click on items to select them • Press I to close
          </p>
        </div>
      </div>
    </div>
  );
};
