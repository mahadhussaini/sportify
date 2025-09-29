import React from 'react';
import { Radio, MapPin, Clock } from 'lucide-react';
import Card from './Card';

const LiveMatchCard = ({ match, isLive = true }) => {
  const getSportColor = () => {
    const colors = {
      football: 'text-green-600 bg-green-50 dark:bg-green-900/20',
      basketball: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20',
      cricket: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
      tennis: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20',
      hockey: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
      baseball: 'text-red-600 bg-red-50 dark:bg-red-900/20',
    };
    return colors[match.sport] || 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
  };

  const formatScore = (score) => {
    if (score === undefined || score === null) return isLive ? '0' : '-';
    if (typeof score === 'string') return score;
    return score.toString();
  };

  return (
    <Card className="group">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSportColor()}`}>
            {match.sport.charAt(0).toUpperCase() + match.sport.slice(1)}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {match.league}
          </span>
        </div>
        
        {isLive && (
          <div className="flex items-center space-x-1 text-red-500">
            <Radio className="w-3 h-3 animate-pulse" />
            <span className="text-xs font-medium">LIVE</span>
          </div>
        )}
      </div>

      {/* Teams and Scores */}
      <div className="space-y-3 mb-4">
        {/* Home Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{match.homeTeam.logo}</div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                {match.homeTeam.name}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Home
              </div>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatScore(match.homeTeam.score, match.sport)}
          </div>
        </div>

        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{match.awayTeam.logo}</div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                {match.awayTeam.name}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Away
              </div>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatScore(match.awayTeam.score, match.sport)}
          </div>
        </div>
      </div>

      {/* Match Info */}
      <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        {isLive ? (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{match.time}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{match.stadium}</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{match.date} at {match.time}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{match.stadium}</span>
            </div>
          </div>
        )}
      </div>

      {isLive && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
            <div 
              className="bg-red-500 h-1 rounded-full animate-pulse" 
              style={{ width: '70%' }}
            ></div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default LiveMatchCard;
