import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { InventoryItem, Item } from '../types/game';
import { ITEMS } from '../game/config/items';
import { CRAFTED_ITEMS } from '../game/config/crafting';

interface InventoryStore {
  inventory: InventoryItem[];
  selectedSlot: number | null;
  maxSlots: number;
  
  // Actions
  addItem: (itemId: string, quantity: number) => boolean;
  removeItem: (itemId: string, quantity: number) => boolean;
  hasItem: (itemId: string, quantity: number) => boolean;
  getItemQuantity: (itemId: string) => number;
  selectSlot: (slot: number | null) => void;
  getSelectedItem: () => InventoryItem | null;
  clearInventory: () => void;
  sortInventory: () => void;
}

const ALL_ITEMS = { ...ITEMS, ...CRAFTED_ITEMS };

export const useInventoryStore = create<InventoryStore>()(
  immer((set, get) => ({
    inventory: [
      // Start with some basic items
      { item: ALL_ITEMS.carrot_seed, quantity: 10 },
      { item: ALL_ITEMS.wheat_seed, quantity: 10 },
      { item: ALL_ITEMS.wood, quantity: 20 },
      { item: ALL_ITEMS.stone, quantity: 10 },
    ],
    selectedSlot: null,
    maxSlots: 36,

    addItem: (itemId: string, quantity: number) => {
      const item = ALL_ITEMS[itemId];
      if (!item) {
        console.error(`Item ${itemId} not found`);
        return false;
      }

      const { inventory, maxSlots } = get();
      
      // Check if item already exists in inventory
      const existingIndex = inventory.findIndex(inv => inv.item.id === itemId);
      
      if (existingIndex !== -1) {
        // Item exists, try to stack
        const existing = inventory[existingIndex];
        if (item.stackable) {
          const newQuantity = existing.quantity + quantity;
          if (newQuantity <= item.maxStack) {
            set((state) => {
              state.inventory[existingIndex].quantity = newQuantity;
            });
            return true;
          } else {
            // Fill current stack and create new stacks
            const remaining = newQuantity - item.maxStack;
            set((state) => {
              state.inventory[existingIndex].quantity = item.maxStack;
            });
            return get().addItem(itemId, remaining);
          }
        }
      }
      
      // Add as new item
      if (inventory.length < maxSlots) {
        set((state) => {
          state.inventory.push({ item, quantity });
        });
        return true;
      }
      
      console.warn('Inventory full');
      return false;
    },

    removeItem: (itemId: string, quantity: number) => {
      const { inventory } = get();
      const existingIndex = inventory.findIndex(inv => inv.item.id === itemId);
      
      if (existingIndex === -1) {
        return false;
      }
      
      const existing = inventory[existingIndex];
      if (existing.quantity < quantity) {
        return false;
      }
      
      set((state) => {
        if (existing.quantity === quantity) {
          state.inventory.splice(existingIndex, 1);
        } else {
          state.inventory[existingIndex].quantity -= quantity;
        }
      });
      
      return true;
    },

    hasItem: (itemId: string, quantity: number) => {
      const { inventory } = get();
      const existing = inventory.find(inv => inv.item.id === itemId);
      return existing ? existing.quantity >= quantity : false;
    },

    getItemQuantity: (itemId: string) => {
      const { inventory } = get();
      const existing = inventory.find(inv => inv.item.id === itemId);
      return existing ? existing.quantity : 0;
    },

    selectSlot: (slot: number | null) => {
      set((state) => {
        state.selectedSlot = slot;
      });
    },

    getSelectedItem: () => {
      const { inventory, selectedSlot } = get();
      if (selectedSlot === null || selectedSlot >= inventory.length) {
        return null;
      }
      return inventory[selectedSlot];
    },

    clearInventory: () => {
      set((state) => {
        state.inventory = [];
        state.selectedSlot = null;
      });
    },

    sortInventory: () => {
      set((state) => {
        state.inventory.sort((a, b) => {
          // Sort by type, then by name
          if (a.item.type !== b.item.type) {
            return a.item.type.localeCompare(b.item.type);
          }
          return a.item.name.localeCompare(b.item.name);
        });
      });
    },
  }))
);

