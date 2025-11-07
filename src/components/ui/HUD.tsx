import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { usePlayerStore } from '../../store/playerStore';
import { SEASON_COLORS } from '../../game/config/gameData';

export const HUD: React.FC = () => {
  const { currentSeason, currentDay, currentTime, weather } = useGameStore();
  const { energy, maxEnergy, money, level, experience, equippedTool } = usePlayerStore();

  const seasonColor = SEASON_COLORS[currentSeason];
  const timeString = `${Math.floor(currentTime)}:${String(Math.floor((currentTime % 1) * 60)).padStart(2, '0')}`;
  const experiencePercent = (experience / (100 * level)) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="flex justify-between items-start p-4 gap-4">
        {/* Left side - Player stats */}
        <div className="game-panel pointer-events-auto">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-amber-900">Level {level}</span>
                <div className="w-32 h-2 bg-amber-300 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-500 transition-all duration-300"
                    style={{ width: `${experiencePercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-amber-900">
                  Energy: {energy}/{maxEnergy}
                </span>
                <div className="w-32 h-2 bg-amber-300 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 transition-all duration-300"
                    style={{ width: `${(energy / maxEnergy) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="hud-counter">
              <span className="text-xl">💰</span>
              <span>{money}g</span>
            </div>
          </div>
        </div>

        {/* Right side - Time and season */}
        <div className="game-panel pointer-events-auto">
          <div className="flex flex-col gap-2 items-end">
            <div
              className="px-4 py-2 rounded-full font-bold text-white shadow-lg"
              style={{ backgroundColor: seasonColor }}
            >
              <span className="capitalize">{currentSeason}</span> - Day {currentDay}
            </div>

            <div className="hud-counter">
              <span className="text-xl">🕐</span>
              <span>{timeString}</span>
            </div>

            <div className="hud-counter">
              <span className="text-xl">
                {weather === 'sunny' && '☀️'}
                {weather === 'rainy' && '🌧️'}
                {weather === 'cloudy' && '☁️'}
                {weather === 'snowy' && '❄️'}
              </span>
              <span className="capitalize">{weather}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom - Tool selection */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
        <div className="game-panel">
          <div className="flex gap-2 items-center">
            <span className="text-sm font-bold text-amber-900 mr-2">Tools:</span>
            {(['hoe', 'wateringCan', 'axe', 'pickaxe', 'scythe'] as const).map((tool, index) => (
              <button
                key={tool}
                className={`inventory-slot ${equippedTool === tool ? 'active' : ''}`}
                onClick={() => usePlayerStore.getState().equipTool(tool)}
                title={tool}
              >
                <span className="text-2xl">
                  {tool === 'hoe' && '🔨'}
                  {tool === 'wateringCan' && '💧'}
                  {tool === 'axe' && '🪓'}
                  {tool === 'pickaxe' && '⛏️'}
                  {tool === 'scythe' && '⚔️'}
                </span>
                <span className="absolute -bottom-1 -right-1 text-xs bg-gray-800 text-white px-1 rounded">
                  {index + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
