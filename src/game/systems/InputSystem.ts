/**
 * Handles keyboard and mouse input
 */
export class InputSystem {
  private keys: Set<string> = new Set();
  private mousePosition: { x: number; y: number } = { x: 0, y: 0 };
  private mouseButtons: Set<number> = new Set();
  private listeners: Map<string, Set<() => void>> = new Map();

  constructor() {
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
  }

  /**
   * Initialize input listeners
   */
  init(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
  }

  /**
   * Clean up input listeners
   */
  destroy(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
  }

  private handleKeyDown(event: KeyboardEvent): void {
    this.keys.add(event.key.toLowerCase());
    this.emit(`keydown:${event.key.toLowerCase()}`);
  }

  private handleKeyUp(event: KeyboardEvent): void {
    this.keys.delete(event.key.toLowerCase());
    this.emit(`keyup:${event.key.toLowerCase()}`);
  }

  private handleMouseMove(event: MouseEvent): void {
    this.mousePosition = { x: event.clientX, y: event.clientY };
  }

  private handleMouseDown(event: MouseEvent): void {
    this.mouseButtons.add(event.button);
    this.emit(`mousedown:${event.button}`);
  }

  private handleMouseUp(event: MouseEvent): void {
    this.mouseButtons.delete(event.button);
    this.emit(`mouseup:${event.button}`);
  }

  /**
   * Check if a key is currently pressed
   */
  isKeyPressed(key: string): boolean {
    return this.keys.has(key.toLowerCase());
  }

  /**
   * Check if any of the keys are pressed
   */
  isAnyKeyPressed(keys: string[]): boolean {
    return keys.some(key => this.isKeyPressed(key));
  }

  /**
   * Check if a mouse button is pressed
   */
  isMouseButtonPressed(button: number): boolean {
    return this.mouseButtons.has(button);
  }

  /**
   * Get current mouse position
   */
  getMousePosition(): { x: number; y: number } {
    return { ...this.mousePosition };
  }

  /**
   * Get movement direction from WASD or arrow keys
   */
  getMovementDirection(): { x: number; y: number } {
    const direction = { x: 0, y: 0 };

    if (this.isAnyKeyPressed(['w', 'arrowup'])) direction.y -= 1;
    if (this.isAnyKeyPressed(['s', 'arrowdown'])) direction.y += 1;
    if (this.isAnyKeyPressed(['a', 'arrowleft'])) direction.x -= 1;
    if (this.isAnyKeyPressed(['d', 'arrowright'])) direction.x += 1;

    // Normalize diagonal movement
    if (direction.x !== 0 && direction.y !== 0) {
      const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y);
      direction.x /= length;
      direction.y /= length;
    }

    return direction;
  }

  /**
   * Register event listener
   */
  on(event: string, callback: () => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    // Return unsubscribe function
    return () => {
      this.listeners.get(event)?.delete(callback);
    };
  }

  /**
   * Emit event to listeners
   */
  private emit(event: string): void {
    this.listeners.get(event)?.forEach(callback => callback());
  }
}

export const inputSystem = new InputSystem();

