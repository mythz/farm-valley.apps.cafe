# Custom Sprites

This folder contains all the custom sprite images for the game.

## How It Works

Files in the `/public/` folder are served directly by Vite at the root URL.
For example, `/public/sprites/player.svg` is accessible at `/sprites/player.svg`

## Adding Custom Sprites

1. Add your sprite image to this folder
2. Name it according to the sprite types below
3. Refresh the browser - your sprite will load automatically!
4. If a sprite is not found, the game uses default colored graphics

## Supported Formats

- `.svg` (recommended - scalable vector graphics)
- `.png` (with transparency)
- `.jpg` / `.jpeg`
- `.webp`

## Sprite Types

### Player
- **Filename:** `player.svg` (or .png, .jpg, etc.)
- **Recommended size:** 32x32 pixels
- **Description:** The player character

### Resources
- **Filename:** `tree.svg`
- **Recommended size:** 32x32 pixels
- **Description:** Tree resource (for gathering wood)

- **Filename:** `rock.svg`
- **Recommended size:** 32x32 pixels
- **Description:** Rock resource (for gathering stone)

### Crops
Each crop uses one sprite for all growth stages (for now).

- `carrot.svg` - Carrot plant
- `corn.svg` - Corn plant
- `wheat.svg` - Wheat plant
- `tomato.svg` - Tomato plant
- `potato.svg` - Potato plant
- `strawberry.svg` - Strawberry plant

**Future:** You can add stage-specific sprites like `carrot_seed.svg`, `carrot_harvestable.svg`, etc.

## Tips

1. **Use SVG for best results** - Scalable and small file size
2. **Keep consistent sizing** - 32x32 pixels recommended
3. **Transparent backgrounds** - Use PNG or SVG with transparency
4. **Test incrementally** - Add one sprite at a time to see how it looks
5. **Check console** - Browser console shows which sprites loaded successfully

## Current Sprites

✅ All sprites are currently loaded from this folder!

Check the browser console for messages like:
- `Sprite assets configured with public folder paths`
- `Loading sprite: player from /sprites/player.svg`
- `✓ Loaded custom sprite: player`

