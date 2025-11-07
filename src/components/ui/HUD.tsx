import { useGameStore } from '../../store/gameStore';
import { Season, TimeOfDay, Weather } from '../../types/game';

export function HUD() {
  const { player, time } = useGameStore();

  const getTimeOfDayIcon = (tod: TimeOfDay) => {
    switch (tod) {
      case TimeOfDay.Morning:
        return '🌅';
      case TimeOfDay.Afternoon:
        return '☀️';
      case TimeOfDay.Evening:
        return '🌆';
      case TimeOfDay.Night:
        return '🌙';
    }
  };

  const getWeatherIcon = (weather: Weather) => {
    switch (weather) {
      case Weather.Sunny:
        return '☀️';
      case Weather.Rainy:
        return '🌧️';
      case Weather.Cloudy:
        return '☁️';
      case Weather.Snowy:
        return '❄️';
    }
  };

  const getSeasonColor = (season: Season) => {
    switch (season) {
      case Season.Spring:
        return 'text-green-600';
      case Season.Summer:
        return 'text-yellow-600';
      case Season.Fall:
        return 'text-orange-600';
      case Season.Winter:
        return 'text-blue-600';
    }
  };

  const formatTime = (hour: number, minute: number) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
  };

  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none">
      <div className="flex justify-end items-start">
        {/* Right side - Time, weather, and player stats stacked */}
        <div className="game-panel p-4 pointer-events-auto">
          <div className="space-y-4">
            {/* Time and weather */}
            <div className="space-y-2 text-center min-w-[200px] pb-4 border-b-2 border-gray-300">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{getTimeOfDayIcon(time.timeOfDay)}</span>
                <span className="font-bold text-lg">{formatTime(time.hour, time.minute)}</span>
              </div>

              <div className={`font-bold ${getSeasonColor(time.season)}`}>
                {time.season.charAt(0).toUpperCase() + time.season.slice(1)}
              </div>

              <div className="text-sm text-gray-600">
                Day {time.day}, Year {time.year}
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 border-t">
                <span className="text-2xl">{getWeatherIcon(time.weather)}</span>
                <span className="text-sm capitalize">{time.weather}</span>
              </div>
            </div>

            {/* Player stats */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👨‍🌾</span>
                <div>
                  <div className="font-bold text-lg">{player.name}</div>
                  <div className="text-sm text-gray-600">Level {player.level}</div>
                </div>
              </div>

              {/* Energy bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Energy</span>
                  <span>{player.energy}/100</span>
                </div>
                <div className="w-40 h-3 bg-gray-300 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-300"
                    style={{ width: `${player.energy}%` }}
                  />
                </div>
              </div>

              {/* Experience bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>XP</span>
                  <span>{player.experience}/{player.level * 100}</span>
                </div>
                <div className="w-40 h-3 bg-gray-300 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300"
                    style={{ width: `${(player.experience / (player.level * 100)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Coins */}
              <div className="flex items-center gap-2 text-yellow-600 font-bold">
                <span className="text-xl">💰</span>
                <span>{player.coins} coins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

