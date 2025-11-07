# Custom Sprites Guide

**IMPORTANT: Sprites should be placed in `/public/sprites/` folder, not here!**

This folder (`/src/assets/sprites/`) is for reference only. The actual sprites used by the game are loaded from the `/public/sprites/` folder.

## How to Use

1. Add your sprite images to the `/public/sprites/` folder
2. Name them according to the sprite types listed below
3. Supported formats: `.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`
4. The game will automatically load your custom sprites
5. If a sprite is not found, the game will use default graphics

## Sprite Types

### Player
- **Filename:** `player.png` (or .jpg, .jpeg, .webp, .svg)
- **Recommended size:** 32x32 pixels
- **Description:** The player character sprite

### Resources
- **Filename:** `tree.png`
- **Recommended size:** 32x32 pixels
- **Description:** Tree resource sprite (for gathering wood)

- **Filename:** `rock.png`
- **Recommended size:** 32x32 pixels
- **Description:** Rock resource sprite (for gathering stone)

### Crops
Each crop has 5 growth stages. Name format: `{crop}_{stage}.png`

**Crop Types:** `carrot`, `corn`, `wheat`, `tomato`, `potato`, `strawberry`

**Growth Stages:** `seed`, `sprout`, `growing`, `mature`, `harvestable`

**Examples:**
- `carrot_seed.png` - Carrot in seed stage
- `carrot_sprout.png` - Carrot in sprout stage
- `carrot_growing.png` - Carrot in growing stage
- `carrot_mature.png` - Carrot in mature stage
- `carrot_harvestable.png` - Carrot ready to harvest
- `corn_seed.png` - Corn in seed stage
- `wheat_harvestable.png` - Wheat ready to harvest
- etc.

## Tips

1. **Transparent backgrounds:** Use PNG format with transparent backgrounds for best results
2. **Consistent sizing:** Keep all sprites the same size (32x32 recommended) for visual consistency
3. **Pixel art:** The game uses a cartoonish style, so pixel art or hand-drawn sprites work well
4. **Testing:** Add sprites one at a time to see how they look in the game
5. **Fallback:** If you don't provide a sprite, the game will use default colored shapes

## Example Workflow

1. Create a 32x32 pixel sprite in your favorite image editor
2. Save it as `player.png` in this folder
3. Refresh the game - your custom player sprite will appear!
4. Repeat for other sprites you want to customize

## Current Sprite Support

✅ **Implemented:**
- Player character
- Trees (wood resource)
- Rocks (stone resource)
- All crop growth stages (carrot, corn, wheat, tomato, potato, strawberry)

🔜 **Coming Soon:**
- Animals (cow, chicken, sheep, pig)
- Buildings (house, barn, coop, workshop)
- NPCs (various characters)
- UI elements

## Notes

- The game checks for sprites at startup and when rendering
- Sprites are cached after first load for performance
- You can hot-reload sprites by refreshing the browser
- Console will show which sprites loaded successfully

