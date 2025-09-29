import React from 'react';
import { Heart, MapPin, Calendar, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import { useApp } from '../contexts/hooks';

const TeamCard = ({ team, onClick }) => {
  const navigate = useNavigate();
  const { favoriteTeams, toggleFavoriteTeam } = useApp();
  const isFavorite = favoriteTeams.includes(team.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavoriteTeam(team.id);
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

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/team/${team.id}`);
    }
  };

  return (
    <Card onClick={handleCardClick} className="group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={team.logo}
            alt={`${team.name} logo`}
            className="w-12 h-12 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
              {team.name}
            </h3>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSportColor(team.sport)}`}>
              {team.sport.charAt(0).toUpperCase() + team.sport.slice(1)}
            </span>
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

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
        {team.description}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{team.country}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Founded {team.founded}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <Trophy className="w-4 h-4 mr-2" />
          <span>{team.stadium}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600 dark:text-green-400">
            {team.stats.wins || team.stats.points || team.stats.runs || 0}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {team.sport === 'basketball' ? 'Points' : team.sport === 'cricket' ? 'Runs' : 'Wins'}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-red-600 dark:text-red-400">
            {team.stats.losses || team.stats.rebounds || team.stats.wickets || 0}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {team.sport === 'basketball' ? 'Rebounds' : team.sport === 'cricket' ? 'Wickets' : 'Losses'}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TeamCard;
