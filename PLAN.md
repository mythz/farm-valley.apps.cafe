# Creating a 2D Farmville Valley Game (Sasquatch Style)

## Game Concept Overview
Create a charming 2D farming simulation game inspired by Farmville's mechanics with the whimsical outdoor aesthetic of Sneaky Sasquatch. Players manage a valley farm, grow crops, raise animals, craft items, and explore a cozy wilderness setting featuring forest creatures and hidden secrets.

## Sasquatch Style Visual & Narrative Identity

**Critical Design Direction**: The game MUST capture Sneaky Sasquatch's distinctive cartoonish charm and humor. This means:
- **Art Style**: Soft, rounded character designs with exaggerated proportions (big heads, stubby limbs). Hand-drawn aesthetic with visible brush strokes and texture, NOT pixel art. Characters should have simple, expressive faces with large eyes and minimal detail.
- **Color Palette**: Warm, saturated colors with a painterly feel—rich forest greens, golden wheat fields, cozy orange sunsets, and bright blue skies. Avoid harsh gradients; use flat color blocks with subtle shading.
- **Humor & Tone**: Playful and lighthearted with silly character animations (exaggerated running, comical reactions when crops are ready). NPC dialogue should be quirky and mildly absurd (a bear who insists on trading only fish, a raccoon who runs a questionable "business").
- **Environmental Details**: Include Sasquatch-style elements like camping gear scattered around, trash cans to rummage through, rangers with funny hats, quirky signage with intentional typos, and hidden forest creatures peeking from bushes. The world should feel lived-in and whimsical, not sterile or grid-perfect.

## Core Gameplay Features

### Farming Mechanics
- **Crop System**: Plant, water, and harvest various crops with different growth cycles (carrots, corn, berries, mushrooms)
- **Animal Husbandry**: Raise chickens, cows, sheep, and forest creatures like rabbits and deer
- **Resource Gathering**: Chop trees, mine rocks, fish in streams, and forage for wild items
- **Crafting System**: Convert raw materials into processed goods (flour from wheat, cheese from milk)
- **Farm Customization**: Place buildings, fences, decorations, and pathways

### Sasquatch-Style Elements
- **Wilderness Exploration**: Hidden forest areas, caves, and mountain trails to discover
- **NPC Characters**: Quirky woodland creatures and fellow farmers with unique personalities
- **Mini-Games**: Fishing challenges, berry picking contests, wildlife photography
- **Ranger Stations**: Trading posts and quest hubs scattered throughout the valley
- **Seasonal Events**: Special activities tied to in-game seasons and holidays

## Recommended Technology Stack

### Frontend Framework
**React 19+ with TypeScript**
- Component-based architecture perfect for UI elements (inventory, shop, crafting menus)
- Strong typing prevents bugs in complex game state management
- Large ecosystem and excellent documentation
- React hooks for managing game loops and state updates

### Game Rendering Engine
**PixiJS v7+** (Recommended)
- High-performance 2D WebGL rendering engine
- Excellent sprite handling and animation support
- Tilemap support for grid-based farm layout
- Particle effects for visual polish (dust clouds, sparkles, rain)
- Works seamlessly with React via @pixi/react

### Database
- All game data stored in local browser storage (e.g. IndexedDB/localStorage)

### Asset Management & Graphics
**Tools:**
- **Aseprite** or **Piskel**: Creating pixel art sprites
- **Tiled Map Editor**: Designing farm layouts and world maps
- **TexturePacker**: Optimizing sprite sheets

**Asset Loading:**
- PixiJS Asset Loader for sprites and spritesheets
- Lazy loading for optimization

### Animation
**GreenSock (GSAP)** 
- Smooth UI animations and transitions
- Character movement tweening
- Special effects timing

### Build Tools
**Vite** (Recommended)
- Lightning-fast HMR for development
- Optimized production builds
- Excellent TypeScript support
- Plugin ecosystem for asset optimization

### Additional Libraries

**Game Logic:**
- **immer**: Immutable state updates for game grid
- **date-fns**: Time-based mechanics (crop growth, daily quests)
- **uuid**: Generating unique IDs for items and entities

**UI Components:**
- **Tailwind CSS**: Utility-first styling for menus and HUD
- **Framer Motion**: Advanced UI animations (React-specific alternative to GSAP)
- **react-spring**: Physics-based animations for game feel

**Sound:**
- **Howler.js**: Cross-browser audio with sprite support
- Background music, ambient sounds, and SFX management

## Project Structure

```
farmville-valley/
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── FarmGrid.tsx
│   │   │   ├── Player.tsx
│   │   │   └── CropTile.tsx
│   │   ├── ui/
│   │   │   ├── Inventory.tsx
│   │   │   ├── Shop.tsx
│   │   │   └── CraftingMenu.tsx
│   │   └── scenes/
│   │       ├── FarmScene.tsx
│   │       └── ForestScene.tsx
│   ├── game/
│   │   ├── engine/
│   │   ├── entities/
│   │   ├── systems/
│   │   └── config/
│   ├── store/
│   │   ├── gameStore.ts
│   │   ├── inventoryStore.ts
│   │   └── farmStore.ts
│   ├── services/
│   │   ├── supabase.ts
│   │   └── saveGame.ts
│   ├── assets/
│   │   ├── sprites/
│   │   ├── audio/
│   │   └── tilemaps/
│   └── utils/
├── public/
└── package.json
```

## Key Technical Considerations

### Performance Optimization
- Object pooling for frequently created/destroyed entities
- Sprite batching to reduce draw calls
- Culling off-screen elements
- Compressed texture atlases
- Service workers for offline capability

### Save System
- Auto-save every 30-60 seconds
- Cloud sync via Supabase
- Local storage backup for offline play
- Save state versioning for updates

## Art Style Guidelines
- **Visual Style**: Hand-drawn, cartoonish 2D art with soft edges and rounded shapes (NOT pixel art)
- **Character Design**: Chubby, adorable proportions inspired by Sneaky Sasquatch—think big heads, stubby limbs, expressive eyes
- **Color Palette**: Warm, saturated colors with painterly textures—rich greens, golden yellows, cozy oranges
- **Animation**: Bouncy, exaggerated movements (4-8 frame loops) with squash-and-stretch principles
- **UI Style**: Hand-drawn buttons and menus with wobbly lines, nature-themed borders, playful fonts
- **Inspiration**: Sneaky Sasquatch's whimsical outdoor aesthetic meets farming sim mechanics

This tech stack provides excellent performance, developer experience, and scalability for a 2D farming game while keeping the bundle size reasonable for web deployment!

-- AC