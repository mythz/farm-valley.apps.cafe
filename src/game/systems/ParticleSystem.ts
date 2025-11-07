import { Container, Graphics } from 'pixi.js';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
  graphic: Graphics;
}

export class ParticleSystem {
  private particles: Particle[] = [];
  private container: Container;

  constructor(container: Container) {
    this.container = container;
  }

  /**
   * Emit particles at a position
   */
  emit(x: number, y: number, count: number, color: number, options?: {
    velocityRange?: number;
    sizeRange?: [number, number];
    lifeRange?: [number, number];
  }) {
    const velocityRange = options?.velocityRange ?? 100;
    const sizeRange = options?.sizeRange ?? [2, 4];
    const lifeRange = options?.lifeRange ?? [0.5, 1.0];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * velocityRange;
      
      const particle: Particle = {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50, // Slight upward bias
        life: lifeRange[0] + Math.random() * (lifeRange[1] - lifeRange[0]),
        maxLife: lifeRange[0] + Math.random() * (lifeRange[1] - lifeRange[0]),
        color,
        size: sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]),
        graphic: new Graphics(),
      };

      this.particles.push(particle);
      this.container.addChild(particle.graphic);
    }
  }

  /**
   * Emit harvest particles (golden sparkles)
   */
  emitHarvest(x: number, y: number) {
    this.emit(x, y, 10, 0xffd700, {
      velocityRange: 80,
      sizeRange: [3, 6],
      lifeRange: [0.8, 1.2],
    });
  }

  /**
   * Emit wood particles (brown chips)
   */
  emitWood(x: number, y: number) {
    this.emit(x, y, 8, 0x8b4513, {
      velocityRange: 60,
      sizeRange: [2, 5],
      lifeRange: [0.6, 1.0],
    });
  }

  /**
   * Emit stone particles (gray dust)
   */
  emitStone(x: number, y: number) {
    this.emit(x, y, 12, 0x808080, {
      velocityRange: 50,
      sizeRange: [1, 3],
      lifeRange: [0.5, 0.8],
    });
  }

  /**
   * Emit water particles (blue droplets)
   */
  emitWater(x: number, y: number) {
    this.emit(x, y, 6, 0x4da6ff, {
      velocityRange: 40,
      sizeRange: [2, 4],
      lifeRange: [0.4, 0.7],
    });
  }

  /**
   * Update all particles
   */
  update(deltaTime: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];
      
      // Update physics
      particle.x += particle.vx * deltaTime;
      particle.y += particle.vy * deltaTime;
      particle.vy += 200 * deltaTime; // Gravity
      particle.life -= deltaTime;

      // Update visual
      const alpha = Math.max(0, particle.life / particle.maxLife);
      particle.graphic.clear();
      particle.graphic.circle(0, 0, particle.size);
      particle.graphic.fill({ color: particle.color, alpha });
      particle.graphic.x = particle.x;
      particle.graphic.y = particle.y;

      // Remove dead particles
      if (particle.life <= 0) {
        this.container.removeChild(particle.graphic);
        particle.graphic.destroy();
        this.particles.splice(i, 1);
      }
    }
  }

  /**
   * Clear all particles
   */
  clear() {
    for (const particle of this.particles) {
      this.container.removeChild(particle.graphic);
      particle.graphic.destroy();
    }
    this.particles = [];
  }
}

