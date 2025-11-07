/**
 * Sprite Assets - Data URLs for all custom sprites
 * Using inline SVG data URLs for immediate loading without server dependency
 */

// Helper to create data URL from SVG string
const svgToDataUrl = (svg: string) => {
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

// Inline SVG sprites - these load immediately without needing the server
// Using larger dimensions for crisp rendering when scaled
const playerSvgData = `<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="16" cy="20" rx="10" ry="9" fill="#6B4423"/>
  <circle cx="16" cy="11" r="8" fill="#8B5A2B"/>
  <ellipse cx="10" cy="9" rx="2.5" ry="3" fill="#6B4423"/>
  <ellipse cx="22" cy="9" rx="2.5" ry="3" fill="#6B4423"/>
  <ellipse cx="16" cy="13" rx="5" ry="4" fill="#A0764A"/>
  <circle cx="13.5" cy="11" r="1.5" fill="#2C1810"/>
  <circle cx="18.5" cy="11" r="1.5" fill="#2C1810"/>
  <circle cx="14" cy="10.5" r="0.6" fill="#FFFFFF"/>
  <circle cx="19" cy="10.5" r="0.6" fill="#FFFFFF"/>
  <ellipse cx="16" cy="13.5" rx="1.2" ry="1" fill="#5A3A1F"/>
  <path d="M 14.5 15 Q 16 16 17.5 15" stroke="#2C1810" stroke-width="0.8" fill="none" stroke-linecap="round"/>
  <ellipse cx="9" cy="19" rx="3" ry="5" fill="#6B4423" transform="rotate(-20 9 19)"/>
  <ellipse cx="23" cy="19" rx="3" ry="5" fill="#6B4423" transform="rotate(20 23 19)"/>
  <ellipse cx="12" cy="28" rx="3" ry="2.5" fill="#5A3A1F"/>
  <ellipse cx="20" cy="28" rx="3" ry="2.5" fill="#5A3A1F"/>
  <ellipse cx="16" cy="22" rx="4" ry="3.5" fill="#8B5A2B"/>
</svg>`;

const treeSvgData = `<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="4" height="10" fill="#6B4423"/>
  <circle cx="16" cy="14" r="8" fill="#2E7D32"/>
  <circle cx="12" cy="12" r="6" fill="#388E3C"/>
  <circle cx="20" cy="12" r="6" fill="#388E3C"/>
  <circle cx="16" cy="8" r="5" fill="#43A047"/>
</svg>`;

const rockSvgData = `<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="16" cy="18" rx="10" ry="8" fill="#808080"/>
  <ellipse cx="13" cy="15" rx="6" ry="5" fill="#696969"/>
  <ellipse cx="20" cy="17" rx="5" ry="4" fill="#A9A9A9"/>
  <ellipse cx="16" cy="20" rx="4" ry="3" fill="#5A5A5A"/>
</svg>`;

// Convert to data URLs
const playerSvg = svgToDataUrl(playerSvgData);
const treeSvg = svgToDataUrl(treeSvgData);
const rockSvg = svgToDataUrl(rockSvgData);

// For crops, use simple colored circles for now (can be replaced with actual SVGs)
// Using 64x64 dimensions for crisp rendering
const carrotSvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="10" fill="#FF6B35"/><path d="M 16 6 L 14 12 L 18 12 Z" fill="#4CAF50"/></svg>`);
const cornSvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><ellipse cx="16" cy="16" rx="6" ry="10" fill="#FFD54F"/><rect x="14" y="22" width="4" height="6" fill="#8BC34A"/></svg>`);
const wheatSvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="12" width="2" height="14" fill="#D4A574"/><ellipse cx="16" cy="10" rx="4" ry="6" fill="#F4E4C1"/></svg>`);
const tomatoSvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="17" r="9" fill="#E53935"/><path d="M 16 8 L 14 12 L 18 12 Z" fill="#4CAF50"/></svg>`);
const potatoSvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><ellipse cx="16" cy="16" rx="10" ry="7" fill="#A1887F"/><ellipse cx="13" cy="14" rx="2" ry="1.5" fill="#6D4C41"/><ellipse cx="19" cy="17" rx="1.5" ry="1" fill="#6D4C41"/></svg>`);
const strawberrySvg = svgToDataUrl(`<svg width="64" height="64" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><ellipse cx="16" cy="18" rx="7" ry="8" fill="#E91E63"/><path d="M 16 10 L 12 14 L 20 14 Z" fill="#4CAF50"/><circle cx="13" cy="16" r="1" fill="#FFF59D"/><circle cx="16" cy="19" r="1" fill="#FFF59D"/><circle cx="19" cy="16" r="1" fill="#FFF59D"/></svg>`);
const sasquatchSvg = playerSvg; // Use player sprite

console.log('Sprite assets configured with inline SVG data URLs');

// Map sprite types to their URLs
export const spriteAssets: Record<string, string> = {
  'player': playerSvg,
  'tree': treeSvg,
  'rock': rockSvg,
  'carrot': carrotSvg,
  'corn': cornSvg,
  'wheat': wheatSvg,
  'tomato': tomatoSvg,
  'potato': potatoSvg,
  'strawberry': strawberrySvg,
  'sasquatch': sasquatchSvg,
  
  // Crop stages - using the same sprite for all stages for now
  // You can add specific stage sprites later
  'carrot_seed': carrotSvg,
  'carrot_sprout': carrotSvg,
  'carrot_growing': carrotSvg,
  'carrot_mature': carrotSvg,
  'carrot_harvestable': carrotSvg,
  
  'corn_seed': cornSvg,
  'corn_sprout': cornSvg,
  'corn_growing': cornSvg,
  'corn_mature': cornSvg,
  'corn_harvestable': cornSvg,
  
  'wheat_seed': wheatSvg,
  'wheat_sprout': wheatSvg,
  'wheat_growing': wheatSvg,
  'wheat_mature': wheatSvg,
  'wheat_harvestable': wheatSvg,
  
  'tomato_seed': tomatoSvg,
  'tomato_sprout': tomatoSvg,
  'tomato_growing': tomatoSvg,
  'tomato_mature': tomatoSvg,
  'tomato_harvestable': tomatoSvg,
  
  'potato_seed': potatoSvg,
  'potato_sprout': potatoSvg,
  'potato_growing': potatoSvg,
  'potato_mature': potatoSvg,
  'potato_harvestable': potatoSvg,
  
  'strawberry_seed': strawberrySvg,
  'strawberry_sprout': strawberrySvg,
  'strawberry_growing': strawberrySvg,
  'strawberry_mature': strawberrySvg,
  'strawberry_harvestable': strawberrySvg,
};

console.log('Loaded sprite assets:', Object.keys(spriteAssets));
console.log('Sample sprite URL:', spriteAssets.player);

