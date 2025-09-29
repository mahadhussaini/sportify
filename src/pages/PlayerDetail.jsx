import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Trophy, 
  Award,
  TrendingUp, 
  ArrowLeft,
  Share2,
  ExternalLink,
  BarChart3
} from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import NewsCard from '../components/NewsCard';

const PlayerDetail = () => {
  const { playerId } = useParams();
  const { data, favoritePlayers, toggleFavoritePlayer } = useApp();
  
  const player = data.players.find(p => p.id === parseInt(playerId));
  const isFavorite = favoritePlayers.includes(parseInt(playerId));

  // Get related data
  const playerNews = data.newsArticles.filter(article =>
    article.title.toLowerCase().includes(player?.name.toLowerCase() || '') ||
    article.summary.toLowerCase().includes(player?.name.toLowerCase() || '') ||
    article.title.toLowerCase().includes(player?.name.split(' ')[0].toLowerCase() || '')
  );

  if (!player) {
    return (
      <div className="space-y-6">
        <Card>
          <div className="text-center py-12">
            <Award className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Player Not Found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              The player you're looking for doesn't exist.
            </p>
            <Link to="/sports" className="btn-primary">
              Browse Players
            </Link>
          </div>
        </Card>
      </div>
    );
  }


  const getStatCards = () => {
    const stats = [];
    
    switch (player.sport) {
      case 'football':
        stats.push(
          { label: 'Goals', value: player.stats.goals, color: 'text-green-600 dark:text-green-400' },
          { label: 'Assists', value: player.stats.assists, color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Matches', value: player.stats.matches, color: 'text-purple-600 dark:text-purple-400' },
          { label: 'Trophies', value: player.stats.trophies, color: 'text-yellow-600 dark:text-yellow-400' }
        );
        break;
      case 'basketball':
        stats.push(
          { label: 'Points', value: player.stats.points?.toLocaleString(), color: 'text-orange-600 dark:text-orange-400' },
          { label: 'Rebounds', value: player.stats.rebounds?.toLocaleString(), color: 'text-green-600 dark:text-green-400' },
          { label: 'Assists', value: player.stats.assists?.toLocaleString(), color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Games', value: player.stats.games, color: 'text-purple-600 dark:text-purple-400' }
        );
        break;
      case 'cricket':
        stats.push(
          { label: 'Runs', value: player.stats.runs?.toLocaleString(), color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Centuries', value: player.stats.centuries, color: 'text-yellow-600 dark:text-yellow-400' },
          { label: 'Matches', value: player.stats.matches, color: 'text-purple-600 dark:text-purple-400' },
          { label: 'Average', value: player.stats.average, color: 'text-green-600 dark:text-green-400' }
        );
        break;
      default:
        stats.push(
          { label: 'Score', value: '0', color: 'text-gray-600 dark:text-gray-400' },
          { label: 'Games', value: '0', color: 'text-gray-600 dark:text-gray-400' }
        );
    }
    
    return stats;
  };

  const statCards = getStatCards();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Link
          to="/sports"
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Player Details
        </h1>
      </div>

      {/* Player Hero Section */}
      <Card className="overflow-hidden">
        <div className="relative bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-white">
          <div className="absolute top-4 right-4 flex items-center space-x-2">
            <button
              onClick={() => toggleFavoritePlayer(player.id)}
              className={`p-2 rounded-full transition-colors duration-200 ${
                isFavorite
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-white/20 hover:bg-white/30'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-200">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-start space-x-6">
            <img
              src={player.image}
              alt={player.name}
              className="w-24 h-24 rounded-full border-4 border-white/20 object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{player.name}</h1>
              <div className="flex items-center space-x-4 text-white/80 mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white/20`}>
                  {player.sport.charAt(0).toUpperCase() + player.sport.slice(1)}
                </span>
                <span>{player.position}</span>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{player.country}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{player.age} years old</span>
                </div>
              </div>
              <p className="text-white/90 text-lg">Playing for {player.team}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 dark:bg-gray-800/50">
          {statCards.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Player Info & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-500" />
            <span>Player Information</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Full Name</div>
              <div className="font-medium text-gray-900 dark:text-white">{player.name}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Team</div>
              <div className="font-medium text-gray-900 dark:text-white">{player.team}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Position</div>
              <div className="font-medium text-gray-900 dark:text-white">{player.position}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Age</div>
              <div className="font-medium text-gray-900 dark:text-white">{player.age} years</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Country</div>
              <div className="font-medium text-gray-900 dark:text-white">{player.country}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Sport</div>
              <div className="font-medium text-gray-900 dark:text-white capitalize">{player.sport}</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full btn-secondary flex items-center justify-center space-x-2">
              <ExternalLink className="w-4 h-4" />
              <span>Player Profile</span>
            </button>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {/* Detailed Stats */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              <span>Career Statistics</span>
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {statCards.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{stat.label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Achievements */}
          {player.achievements && player.achievements.length > 0 && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span>Achievements & Awards</span>
              </h3>
              
              <div className="space-y-3">
                {player.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <Award className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    <span className="font-medium text-gray-900 dark:text-white">{achievement}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Player News */}
          {playerNews.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span>Latest News</span>
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {playerNews.slice(0, 3).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerDetail;
