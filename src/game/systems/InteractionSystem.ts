import { useGameStore } from '../../store/gameStore';
import { useFarmStore } from '../../store/farmStore';
import { useInventoryStore } from '../../store/inventoryStore';
import { useNotificationStore } from '../../components/ui/Notifications';
import type { GridPosition } from '../../types/game';
import { CropType, PlayerAction } from '../../types/game';
import { CROP_CONFIGS } from '../config/crops';

const TILE_SIZE = 32;
const GRID_SIZE = 40;

export class InteractionSystem {
  private lastInteractionTime = 0;
  private lastNotificationTime = 0;
  private interactionCooldown = 300; // ms
  private notificationCooldown = 2000; // ms - prevent notification spam

  /**
   * Get the grid position the player is facing
   */
  getTargetGridPosition(): GridPosition | null {
    const gameStore = useGameStore.getState();
    const player = gameStore.player;
    
    let targetX = player.position.x;
    let targetY = player.position.y;

    // Offset based on direction
    const offset = TILE_SIZE;
    switch (player.direction) {
      case 'up':
        targetY -= offset;
        break;
      case 'down':
        targetY += offset;
        break;
      case 'left':
        targetX -= offset;
        break;
      case 'right':
        targetX += offset;
        break;
    }

    const col = Math.floor(targetX / TILE_SIZE);
    const row = Math.floor(targetY / TILE_SIZE);

    // Check bounds
    if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) {
      return null;
    }

    return { row, col };
  }

  /**
   * Handle planting a seed
   */
  plantSeed(): boolean {
    const now = Date.now();
    if (now - this.lastInteractionTime < this.interactionCooldown) {
      return false;
    }

    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const inventoryStore = useInventoryStore.getState();
    const selectedItem = inventoryStore.getSelectedItem();

    if (!selectedItem || selectedItem.item.type !== 'seed') {
      // Only show notification if enough time has passed (prevent spam)
      if (now - this.lastNotificationTime >= this.notificationCooldown) {
        useNotificationStore.getState().addNotification('Select seeds from inventory first!', 'warning');
        this.lastNotificationTime = now;
      }
      return false;
    }

    // Find the crop type from the seed
    const cropType = this.getCropTypeFromSeed(selectedItem.item.id);
    if (!cropType) return false;

    const farmStore = useFarmStore.getState();
    const gameStore = useGameStore.getState();

    // Check if tile is already occupied
    if (farmStore.getCropAt(targetPos)) {
      useNotificationStore.getState().addNotification('Tile already occupied!', 'warning');
      return false;
    }

    // Plant the crop
    const cropId = farmStore.plantCrop(cropType, targetPos, gameStore.time.day);
    if (cropId) {
      // Remove seed from inventory
      inventoryStore.removeItem(selectedItem.item.id, 1);
      
      // Use energy
      gameStore.useEnergy(5);
      gameStore.setPlayerAction(PlayerAction.Planting);

      this.lastInteractionTime = now;
      useNotificationStore.getState().addNotification(`Planted ${cropType}!`, 'success');
      return true;
    }

    return false;
  }

  /**
   * Handle watering a crop
   */
  waterCrop(): boolean {
    const now = Date.now();
    if (now - this.lastInteractionTime < this.interactionCooldown) {
      return false;
    }

    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const farmStore = useFarmStore.getState();
    const crop = farmStore.getCropAt(targetPos);

    if (!crop) {
      return false;
    }

    if (crop.wateredToday) {
      useNotificationStore.getState().addNotification('Already watered today!', 'info');
      return false;
    }

    const gameStore = useGameStore.getState();
    
    // Water the crop
    if (farmStore.waterCrop(crop.id)) {
      gameStore.useEnergy(3);
      gameStore.setPlayerAction(PlayerAction.Watering);

      this.lastInteractionTime = now;
      useNotificationStore.getState().addNotification('Watered crop! 💧', 'success');
      return true;
    }

    return false;
  }

  /**
   * Handle harvesting a crop
   */
  harvestCrop(): boolean {
    const now = Date.now();
    if (now - this.lastInteractionTime < this.interactionCooldown) {
      return false;
    }

    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const farmStore = useFarmStore.getState();
    const crop = farmStore.getCropAt(targetPos);

    if (!crop || crop.stage !== 'harvestable') {
      return false;
    }

    const gameStore = useGameStore.getState();
    const inventoryStore = useInventoryStore.getState();

    // Harvest the crop
    const harvestedItemId = farmStore.harvestCrop(crop.id);
    if (harvestedItemId) {
      // Add to inventory
      const quantity = Math.floor(Math.random() * 2) + 1; // 1-2 items
      inventoryStore.addItem(harvestedItemId, quantity);
      
      // Gain experience and use energy
      gameStore.addExperience(10);
      gameStore.useEnergy(5);
      gameStore.setPlayerAction(PlayerAction.Harvesting);

      this.lastInteractionTime = now;
      useNotificationStore.getState().addNotification(`Harvested ${quantity}x ${harvestedItemId}! 🌾`, 'success');
      return true;
    }

    return false;
  }

  /**
   * Handle chopping a tree
   */
  chopTree(): boolean {
    const now = Date.now();
    if (now - this.lastInteractionTime < this.interactionCooldown) {
      return false;
    }

    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const farmStore = useFarmStore.getState();
    const resource = farmStore.getResourceAt(targetPos);

    if (!resource || resource.type !== 'wood') {
      return false;
    }

    const gameStore = useGameStore.getState();
    const inventoryStore = useInventoryStore.getState();

    // Damage the resource
    const destroyed = farmStore.damageResource(resource.id, 1);

    if (destroyed) {
      // Add wood to inventory
      const quantity = Math.floor(Math.random() * 2) + 2; // 2-3 wood
      inventoryStore.addItem('wood', quantity);
      useNotificationStore.getState().addNotification(`Got ${quantity}x wood! 🪵`, 'success');
    }

    gameStore.useEnergy(8);
    gameStore.addExperience(5);
    gameStore.setPlayerAction(PlayerAction.Chopping);

    this.lastInteractionTime = now;
    return true;
  }

  /**
   * Handle mining a rock
   */
  mineRock(): boolean {
    const now = Date.now();
    if (now - this.lastInteractionTime < this.interactionCooldown) {
      return false;
    }

    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const farmStore = useFarmStore.getState();
    const resource = farmStore.getResourceAt(targetPos);

    if (!resource || resource.type !== 'stone') {
      return false;
    }

    const gameStore = useGameStore.getState();
    const inventoryStore = useInventoryStore.getState();

    // Damage the resource
    const destroyed = farmStore.damageResource(resource.id, 1);

    if (destroyed) {
      // Add stone to inventory
      const quantity = Math.floor(Math.random() * 2) + 2; // 2-3 stone
      inventoryStore.addItem('stone', quantity);

      // Chance for ore
      if (Math.random() < 0.3) {
        inventoryStore.addItem('iron_ore', 1);
        useNotificationStore.getState().addNotification('Found iron ore! ⛏️', 'success');
      }

      useNotificationStore.getState().addNotification(`Got ${quantity}x stone! 🪨`, 'success');
    }

    gameStore.useEnergy(10);
    gameStore.addExperience(8);
    gameStore.setPlayerAction(PlayerAction.Mining);

    this.lastInteractionTime = now;
    return true;
  }

  /**
   * Handle general interaction (auto-detect what to do)
   */
  interact(): boolean {
    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const farmStore = useFarmStore.getState();

    // Check for resources first
    const resource = farmStore.getResourceAt(targetPos);
    if (resource) {
      if (resource.type === 'wood') {
        return this.chopTree();
      } else if (resource.type === 'stone') {
        return this.mineRock();
      }
    }

    // Check for crops
    const crop = farmStore.getCropAt(targetPos);
    if (crop) {
      // If there's a crop, try to harvest or water it
      if (crop.stage === 'harvestable') {
        return this.harvestCrop();
      } else if (!crop.wateredToday) {
        return this.waterCrop();
      }
    } else {
      // No crop, try to plant
      return this.plantSeed();
    }

    return false;
  }

  /**
   * Get crop type from seed item ID
   */
  private getCropTypeFromSeed(seedId: string): CropType | null {
    for (const [cropType, config] of Object.entries(CROP_CONFIGS)) {
      if (config.seedItemId === seedId) {
        return cropType as CropType;
      }
    }
    return null;
  }

  /**
   * Till soil at target position
   */
  tillSoil(): boolean {
    const targetPos = this.getTargetGridPosition();
    if (!targetPos) return false;

    const gameStore = useGameStore.getState();
    const grid = gameStore.farmGrid;

    if (grid[targetPos.row][targetPos.col].type === 'grass') {
      // Till the soil
      gameStore.useEnergy(2);
      gameStore.setPlayerAction(PlayerAction.Planting);
      
      console.log(`Tilled soil at (${targetPos.row}, ${targetPos.col})`);
      return true;
    }

    return false;
  }
}

export const interactionSystem = new InteractionSystem();

