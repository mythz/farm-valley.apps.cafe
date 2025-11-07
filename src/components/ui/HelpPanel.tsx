import { useState } from 'react';

export function HelpPanel() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <div className="absolute bottom-4 right-4">
        <button
          onClick={() => setIsOpen(true)}
          className="game-button"
        >
          ❓ Help
        </button>
      </div>
    );
  }

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-h-[700px]">
      <div className="game-panel p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">📖 Farm Valley Guide</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 max-h-[550px] overflow-y-auto">
          <Section title="🎮 Controls">
            <ul className="space-y-1 text-sm">
              <li>• <strong>WASD / Arrow Keys</strong> - Move your character</li>
              <li>• <strong>E</strong> - Interact (plant, water, harvest, chop, mine)</li>
              <li>• <strong>I</strong> - Open/close inventory</li>
              <li>• <strong>S</strong> - Open/close shop</li>
              <li>• <strong>C</strong> - Open/close crafting menu</li>
              <li>• <strong>ESC</strong> - Pause game</li>
            </ul>
          </Section>

          <Section title="🌱 Farming Basics">
            <ul className="space-y-1 text-sm">
              <li>• Buy seeds from the shop (press S)</li>
              <li>• Select seeds in your inventory (press I)</li>
              <li>• Stand next to empty grass and press E to plant</li>
              <li>• Water crops daily by pressing E on them</li>
              <li>• Harvest when crops are golden/ready (press E)</li>
              <li>• Some crops regrow after harvesting!</li>
            </ul>
          </Section>

          <Section title="⛏️ Resource Gathering">
            <ul className="space-y-1 text-sm">
              <li>• <strong>Trees</strong> - Press E to chop, get wood</li>
              <li>• <strong>Rocks</strong> - Press E to mine, get stone and ore</li>
              <li>• Resources respawn over time</li>
              <li>• Gathering uses energy!</li>
            </ul>
          </Section>

          <Section title="🔨 Crafting">
            <ul className="space-y-1 text-sm">
              <li>• Open crafting menu (press C)</li>
              <li>• Select a recipe to see required materials</li>
              <li>• Green checkmark means you can craft it</li>
              <li>• Some recipes require specific buildings</li>
              <li>• Craft tools, food, and valuable items</li>
            </ul>
          </Section>

          <Section title="⚡ Energy System">
            <ul className="space-y-1 text-sm">
              <li>• All actions consume energy</li>
              <li>• Energy restores fully each new day</li>
              <li>• Eat food to restore energy during the day</li>
              <li>• Plan your day wisely!</li>
            </ul>
          </Section>

          <Section title="🕐 Time & Seasons">
            <ul className="space-y-1 text-sm">
              <li>• Time passes automatically (1 real second = 1 game minute)</li>
              <li>• Each season lasts 28 days</li>
              <li>• Different crops grow in different seasons</li>
              <li>• Weather affects crop growth</li>
              <li>• New day starts at 6:00 AM</li>
            </ul>
          </Section>

          <Section title="💰 Making Money">
            <ul className="space-y-1 text-sm">
              <li>• Sell crops and crafted items</li>
              <li>• Complete quests from NPCs</li>
              <li>• Gather and sell resources</li>
              <li>• Higher quality items = more coins</li>
            </ul>
          </Section>

          <Section title="🎯 Tips & Tricks">
            <ul className="space-y-1 text-sm">
              <li>• Start with cheap crops like carrots and wheat</li>
              <li>• Water crops every day for best growth</li>
              <li>• Invest in regrowable crops for long-term profit</li>
              <li>• Gather resources early to build structures</li>
              <li>• Check the shop regularly for new seeds</li>
              <li>• Craft items to increase their value</li>
              <li>• Talk to NPCs for quests and trading</li>
            </ul>
          </Section>

          <Section title="🌟 Goals">
            <ul className="space-y-1 text-sm">
              <li>• Build a thriving farm</li>
              <li>• Complete all quests</li>
              <li>• Unlock all crafting recipes</li>
              <li>• Befriend all NPCs</li>
              <li>• Explore the entire valley</li>
              <li>• Become the best farmer in the valley!</li>
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/50 p-4 rounded-lg">
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      {children}
    </div>
  );
}

