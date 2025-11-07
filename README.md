# 🌾 Farmville Valley - A Sasquatch-Style Farming Game

A charming 2D farming simulation game inspired by Farmville's mechanics with the whimsical outdoor aesthetic of Sneaky Sasquatch. Manage your valley farm, grow crops, raise animals, craft items, and explore a cozy wilderness setting!

![Game Preview](https://via.placeholder.com/800x400/7ec850/ffffff?text=Farmville+Valley)

## 🎮 Features

### Core Gameplay
- **Farming System**: Plant, water, and harvest various crops with different growth cycles
- **Grid-Based Farm**: 32x24 tile farm with varied terrain (grass, water, trees, rocks)
- **Player Movement**: WASD or Arrow Keys to explore your farm
- **Tool System**: Equip different tools (hoe, watering can, axe, pickaxe, scythe)
- **Progressive Growth**: Watch crops grow through multiple stages before harvesting
- **Dynamic Time**: Day/night cycle with seasonal changes
- **Weather System**: Sunny, rainy, cloudy, and snowy weather

### Sasquatch-Style Visual Identity
- **Hand-Drawn Graphics**: Soft, rounded character designs with cartoonish charm
- **Warm Color Palette**: Rich forest greens, golden wheat fields, cozy orange sunsets
- **Playful UI**: Comic Sans-style fonts, wobbly borders, and bouncy animations
- **Whimsical Details**: Animated crops, floating effects, and seasonal filters

### Economy & Progression
- **Money System**: Earn gold by harvesting and selling crops
- **Level Up**: Gain experience to unlock new abilities and increase max energy
- **Shop System**: Buy seeds and items from Pierre's shop
- **Inventory**: 24-slot inventory for managing items

### Current Crop Types
- 🥕 **Carrots** - Spring/Fall crop (4 min growth)
- 🌽 **Corn** - Summer crop (10 min growth)
- 🌾 **Wheat** - Multi-season crop (6 min growth)
- 🫐 **Berries** - Spring/Summer crop (8 min growth)
- 🍄 **Mushrooms** - Fall/Winter crop (5 min growth)
- 🍅 **Tomatoes** - Summer/Fall crop (7 min growth)

## 🛠️ Technology Stack

### Frontend
- **React 19+** with TypeScript for component-based UI
- **PixiJS v7+** for high-performance 2D WebGL rendering
- **Vite** for lightning-fast development and optimized builds

### State Management
- **Zustand** with Immer middleware for immutable state updates
- Separate stores for game, player, inventory, and farm state

### Styling
- **Tailwind CSS** for utility-first styling
- Custom Sasquatch-style components and animations
- Hand-drawn visual effects with CSS

### Additional Libraries
- **date-fns** for time-based mechanics
- **uuid** for generating unique entity IDs

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 How to Play

### Basic Controls
- **Movement**: Use `WASD` or `Arrow Keys` to move your character
- **Tool Selection**: Press `1-5` to equip different tools
  - `1` - Hoe (till soil)
  - `2` - Watering Can (water crops)
  - `3` - Axe (chop trees)
  - `4` - Pickaxe (mine rocks)
  - `5` - Scythe (harvest)

### Farming Workflow
1. **Buy Seeds**: Click the Shop button and purchase seeds
2. **Till Soil**: Equip the hoe (press `1`) and click grass tiles to till them
3. **Plant Seeds**: With tilled soil, select seeds from inventory and plant
4. **Water Crops**: Equip watering can (press `2`) and water your crops
5. **Wait for Growth**: Crops grow through multiple stages over time
6. **Harvest**: When crops sparkle and bounce, click to harvest them
7. **Sell**: Harvested crops automatically convert to gold

### UI Elements
- **Top Left**: Player stats (level, experience, energy, money)
- **Top Right**: Time, season, day, and weather
- **Bottom Center**: Tool selection bar
- **Right Side**: Inventory and Shop buttons

## 📁 Project Structure

```
farmville-valley/
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   └── Game.tsx           # Main game component
│   │   ├── ui/
│   │   │   ├── HUD.tsx            # Heads-up display
│   │   │   ├── Inventory.tsx     # Inventory UI
│   │   │   └── Shop.tsx           # Shop UI
│   │   └── scenes/
│   │       └── FarmScene.tsx      # Farm rendering scene
│   ├── game/
│   │   ├── engine/
│   │   │   ├── PixiGame.ts        # PixiJS game engine wrapper
│   │   │   └── Renderer.ts        # Rendering utilities
│   │   └── config/
│   │       └── gameData.ts        # Game configuration and data
│   ├── store/
│   │   ├── gameStore.ts           # Global game state
│   │   ├── playerStore.ts         # Player state
│   │   ├── inventoryStore.ts      # Inventory management
│   │   └── farmStore.ts           # Farm grid and entities
│   ├── types/
│   │   └── game.ts                # TypeScript type definitions
│   └── utils/                     # Utility functions
├── public/                        # Static assets
└── package.json
```

## 🎨 Art Style Guidelines

The game follows Sneaky Sasquatch's distinctive aesthetic:

- **Character Design**: Chubby, adorable proportions with big heads and stubby limbs
- **Color Palette**: Warm, saturated colors with painterly textures
- **Animation**: Bouncy, exaggerated movements with squash-and-stretch
- **UI Style**: Hand-drawn buttons with wobbly lines and playful fonts
- **Environmental Details**: Lived-in world with quirky details

## 🔮 Future Features (Roadmap)

- [ ] Animal husbandry (chickens, cows, sheep)
- [ ] Crafting system (flour, cheese, etc.)
- [ ] Building placement (barn, silo, coop)
- [ ] NPC characters with dialogue
- [ ] Quest system
- [ ] Mini-games (fishing, berry picking)
- [ ] Forest exploration areas
- [ ] Sound effects and music (Howler.js)
- [ ] Save/load system with cloud sync
- [ ] Multiplayer features

## 🐛 Known Issues

- Crop growth times are accelerated for testing (1 minute = in-game hour)
- Some animations need polish
- Mobile touch controls not yet implemented
- Audio system not yet integrated

## 🤝 Contributing

This is a learning project, but suggestions and feedback are welcome!

## 📄 License

MIT License - feel free to use this code for your own projects!

## 🎮 Credits

- Inspired by **Farmville** (farming mechanics)
- Visual style inspired by **Sneaky Sasquatch** (RAC7 Games)
- Built with React, PixiJS, and lots of ☕

---

**Happy Farming!** 🌱✨
