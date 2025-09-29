import React from 'react';
import { Heart, MapPin, Calendar, Trophy, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import { useApp } from '../contexts/hooks';

const PlayerCard = ({ player, onClick }) => {
  const navigate = useNavigate();
  const { favoritePlayers, toggleFavoritePlayer } = useApp();
  const isFavorite = favoritePlayers.includes(player.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavoritePlayer(player.id);
  };

  const getSportColor = (sport) => {
    const colors = {
      football: 'text-green-600 bg-green-50 dark:bg-green-900/20',
      basketball: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20',
      cricket: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
      tennis: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20',
      hockey: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
      baseball: 'text-red-600 bg-red-50 dark:bg-red-900/20',
    };
    return colors[sport] || 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
  };

  const getMainStat = () => {
    switch (player.sport) {
      case 'football':
        return { label: 'Goals', value: player.stats.goals };
      case 'basketball':
        return { label: 'Points', value: player.stats.points };
      case 'cricket':
        return { label: 'Runs', value: player.stats.runs };
      default:
        return { label: 'Score', value: 0 };
    }
  };

  const getSecondaryStat = () => {
    switch (player.sport) {
      case 'football':
        return { label: 'Assists', value: player.stats.assists };
      case 'basketball':
        return { label: 'Rebounds', value: player.stats.rebounds };
      case 'cricket':
        return { label: 'Centuries', value: player.stats.centuries };
      default:
        return { label: 'Games', value: 0 };
    }
  };

  const mainStat = getMainStat();
  const secondaryStat = getSecondaryStat();

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/player/${player.id}`);
    }
  };

  return (
    <Card onClick={handleCardClick} className="group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={player.image}
            alt={player.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
              {player.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {player.position}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleFavoriteClick}
          className={`p-2 rounded-full transition-colors duration-200 ${
            isFavorite
              ? 'text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
              : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
          }`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex items-center space-x-2 mb-4">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSportColor(player.sport)}`}>
          {player.sport.charAt(0).toUpperCase() + player.sport.slice(1)}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {player.team}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{player.country}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{player.age} years old</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
            {mainStat.value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {mainStat.label}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-secondary-600 dark:text-secondary-400">
            {secondaryStat.value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {secondaryStat.label}
          </div>
        </div>
      </div>

      {/* Top Achievement */}
      {player.achievements && player.achievements.length > 0 && (
        <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-2">
          <Award className="w-3 h-3 text-yellow-500" />
          <span className="line-clamp-1">{player.achievements[0]}</span>
        </div>
      )}
    </Card>
  );
};

export default PlayerCard;
