import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { InventorySlot, Item } from '../types/game';

interface InventoryStore {
  slots: InventorySlot[];
  selectedSlot: number;
  maxSlots: number;

  // Actions
  addItem: (item: Item, quantity: number) => boolean;
  removeItem: (slotIndex: number, quantity: number) => boolean;
  hasItem: (itemType: string, quantity?: number) => boolean;
  getItemCount: (itemType: string) => number;
  selectSlot: (index: number) => void;
  moveItem: (fromSlot: number, toSlot: number) => void;
  clearInventory: () => void;
}

const MAX_INVENTORY_SLOTS = 24;

const createEmptySlot = (): InventorySlot => ({
  item: null,
  quantity: 0,
});

const initialSlots = Array.from({ length: MAX_INVENTORY_SLOTS }, () => createEmptySlot());

export const useInventoryStore = create<InventoryStore>()(
  immer((set, get) => ({
    slots: initialSlots,
    selectedSlot: 0,
    maxSlots: MAX_INVENTORY_SLOTS,

    addItem: (item: Item, quantity: number) => {
      let remainingQuantity = quantity;
      let success = false;

      set((state) => {
        // First, try to add to existing stacks
        if (item.stackable) {
          for (const slot of state.slots) {
            if (slot.item?.type === item.type && slot.quantity < item.maxStack) {
              const spaceAvailable = item.maxStack - slot.quantity;
              const amountToAdd = Math.min(spaceAvailable, remainingQuantity);
              slot.quantity += amountToAdd;
              remainingQuantity -= amountToAdd;

              if (remainingQuantity === 0) {
                success = true;
                return;
              }
            }
          }
        }

        // If there's still quantity remaining, add to empty slots
        if (remainingQuantity > 0) {
          for (const slot of state.slots) {
            if (slot.item === null) {
              const amountToAdd = item.stackable
                ? Math.min(item.maxStack, remainingQuantity)
                : 1;

              slot.item = item;
              slot.quantity = amountToAdd;
              remainingQuantity -= amountToAdd;

              if (remainingQuantity === 0) {
                success = true;
                return;
              }

              if (!item.stackable) {
                break;
              }
            }
          }
        }

        success = remainingQuantity < quantity;
      });

      return success;
    },

    removeItem: (slotIndex: number, quantity: number) => {
      let success = false;

      set((state) => {
        const slot = state.slots[slotIndex];
        if (slot && slot.item && slot.quantity >= quantity) {
          slot.quantity -= quantity;
          if (slot.quantity === 0) {
            slot.item = null;
          }
          success = true;
        }
      });

      return success;
    },

    hasItem: (itemType: string, quantity: number = 1) => {
      const count = get().getItemCount(itemType);
      return count >= quantity;
    },

    getItemCount: (itemType: string) => {
      const { slots } = get();
      return slots.reduce((total, slot) => {
        if (slot.item?.type === itemType) {
          return total + slot.quantity;
        }
        return total;
      }, 0);
    },

    selectSlot: (index: number) =>
      set((state) => {
        if (index >= 0 && index < state.maxSlots) {
          state.selectedSlot = index;
        }
      }),

    moveItem: (fromSlot: number, toSlot: number) =>
      set((state) => {
        if (
          fromSlot >= 0 &&
          fromSlot < state.maxSlots &&
          toSlot >= 0 &&
          toSlot < state.maxSlots
        ) {
          const temp = state.slots[fromSlot];
          state.slots[fromSlot] = state.slots[toSlot];
          state.slots[toSlot] = temp;
        }
      }),

    clearInventory: () =>
      set((state) => {
        state.slots = Array.from({ length: MAX_INVENTORY_SLOTS }, () => createEmptySlot());
        state.selectedSlot = 0;
      }),
  }))
);
