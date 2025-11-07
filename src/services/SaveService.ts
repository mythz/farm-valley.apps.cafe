import { useGameStore } from '../store/gameStore';
import { useInventoryStore } from '../store/inventoryStore';
import { useFarmStore } from '../store/farmStore';

const SAVE_KEY = 'farm_valley_save';
const AUTO_SAVE_INTERVAL = 60000; // Auto-save every 60 seconds

export interface SaveData {
  version: string;
  timestamp: number;
  gameState: any;
  inventoryState: any;
  farmState: any;
}

export class SaveService {
  private autoSaveTimer: number | null = null;

  /**
   * Save the current game state to localStorage
   */
  save(): boolean {
    try {
      const saveData: SaveData = {
        version: '1.0.0',
        timestamp: Date.now(),
        gameState: useGameStore.getState(),
        inventoryState: useInventoryStore.getState(),
        farmState: useFarmStore.getState(),
      };

      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
      console.log('Game saved successfully!');
      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  }

  /**
   * Load the game state from localStorage
   */
  load(): boolean {
    try {
      const savedData = localStorage.getItem(SAVE_KEY);
      if (!savedData) {
        console.log('No save data found');
        return false;
      }

      const saveData: SaveData = JSON.parse(savedData);
      
      // Restore game state
      const gameStore = useGameStore.getState();
      Object.assign(gameStore, saveData.gameState);

      // Restore inventory state
      const inventoryStore = useInventoryStore.getState();
      Object.assign(inventoryStore, saveData.inventoryState);

      // Restore farm state
      const farmStore = useFarmStore.getState();
      Object.assign(farmStore, saveData.farmState);

      console.log('Game loaded successfully!');
      return true;
    } catch (error) {
      console.error('Failed to load game:', error);
      return false;
    }
  }

  /**
   * Check if a save file exists
   */
  hasSaveData(): boolean {
    return localStorage.getItem(SAVE_KEY) !== null;
  }

  /**
   * Delete the save file
   */
  deleteSave(): boolean {
    try {
      localStorage.removeItem(SAVE_KEY);
      console.log('Save data deleted');
      return true;
    } catch (error) {
      console.error('Failed to delete save:', error);
      return false;
    }
  }

  /**
   * Get save file info
   */
  getSaveInfo(): { timestamp: number; version: string } | null {
    try {
      const savedData = localStorage.getItem(SAVE_KEY);
      if (!savedData) return null;

      const saveData: SaveData = JSON.parse(savedData);
      return {
        timestamp: saveData.timestamp,
        version: saveData.version,
      };
    } catch (error) {
      console.error('Failed to get save info:', error);
      return null;
    }
  }

  /**
   * Start auto-save
   */
  startAutoSave(): void {
    if (this.autoSaveTimer) {
      this.stopAutoSave();
    }

    this.autoSaveTimer = window.setInterval(() => {
      this.save();
      console.log('Auto-saved game');
    }, AUTO_SAVE_INTERVAL);

    console.log('Auto-save enabled (every 60 seconds)');
  }

  /**
   * Stop auto-save
   */
  stopAutoSave(): void {
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer);
      this.autoSaveTimer = null;
      console.log('Auto-save disabled');
    }
  }

  /**
   * Export save data as JSON file
   */
  exportSave(): void {
    try {
      const savedData = localStorage.getItem(SAVE_KEY);
      if (!savedData) {
        alert('No save data to export!');
        return;
      }

      const blob = new Blob([savedData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `farm_valley_save_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);

      console.log('Save exported successfully');
    } catch (error) {
      console.error('Failed to export save:', error);
    }
  }

  /**
   * Import save data from JSON file
   */
  importSave(file: File): Promise<boolean> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const saveData: SaveData = JSON.parse(content);
          
          // Validate save data
          if (!saveData.version || !saveData.gameState) {
            throw new Error('Invalid save file');
          }

          localStorage.setItem(SAVE_KEY, content);
          this.load();
          
          console.log('Save imported successfully');
          resolve(true);
        } catch (error) {
          console.error('Failed to import save:', error);
          alert('Failed to import save file!');
          resolve(false);
        }
      };

      reader.readAsText(file);
    });
  }
}

// Export singleton instance
export const saveService = new SaveService();

