import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Trophy, 
  Users, 
  TrendingUp, 
  ArrowLeft,
  Share2,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import PlayerCard from '../components/PlayerCard';
import LiveMatchCard from '../components/LiveMatchCard';
import NewsCard from '../components/NewsCard';

const TeamDetail = () => {
  const { teamId } = useParams();
  const { data, favoriteTeams, toggleFavoriteTeam } = useApp();
  
  const team = data.teams.find(t => t.id === parseInt(teamId));
  const isFavorite = favoriteTeams.includes(parseInt(teamId));

  // Get related data
  const teamPlayers = data.players.filter(player => 
    player.team.toLowerCase().includes(team?.name.toLowerCase() || '')
  );
  
  const teamMatches = data.liveMatches
    .concat(data.upcomingMatches)
    .filter(match => 
      match.homeTeam.name === team?.name || match.awayTeam.name === team?.name
    );

  const teamNews = data.newsArticles.filter(article =>
    article.title.toLowerCase().includes(team?.name.toLowerCase() || '') ||
    article.summary.toLowerCase().includes(team?.name.toLowerCase() || '')
  );

  if (!team) {
    return (
      <div className="space-y-6">
        <Card>
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Team Not Found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              The team you're looking for doesn't exist.
            </p>
            <Link to="/sports" className="btn-primary">
              Browse Teams
            </Link>
          </div>
        </Card>
      </div>
    );
  }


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
          Team Details
        </h1>
      </div>

      {/* Team Hero Section */}
      <Card className="overflow-hidden">
        <div className="relative bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-white">
          <div className="absolute top-4 right-4 flex items-center space-x-2">
            <button
              onClick={() => toggleFavoriteTeam(team.id)}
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
              src={team.logo}
              alt={`${team.name} logo`}
              className="w-24 h-24 rounded-xl border-4 border-white/20"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{team.name}</h1>
              <div className="flex items-center space-x-4 text-white/80 mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white/20`}>
                  {team.sport.charAt(0).toUpperCase() + team.sport.slice(1)}
                </span>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{team.country}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Founded {team.founded}</span>
                </div>
              </div>
              <p className="text-white/90 text-lg">{team.description}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 dark:bg-gray-800/50">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {team.stats.wins || team.stats.points || team.stats.runs || 0}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {team.sport === 'basketball' ? 'Points' : team.sport === 'cricket' ? 'Runs' : 'Wins'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {team.stats.losses || team.stats.rebounds || team.stats.wickets || 0}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {team.sport === 'basketball' ? 'Rebounds' : team.sport === 'cricket' ? 'Wickets' : 'Losses'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {team.stats.draws || team.stats.assists || team.stats.matches || 0}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {team.sport === 'basketball' ? 'Assists' : team.sport === 'cricket' ? 'Matches' : 'Draws'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {teamPlayers.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Players</div>
          </div>
        </div>
      </Card>

      {/* Team Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span>Team Information</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Home Stadium</div>
              <div className="font-medium text-gray-900 dark:text-white">{team.stadium}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Country</div>
              <div className="font-medium text-gray-900 dark:text-white">{team.country}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Founded</div>
              <div className="font-medium text-gray-900 dark:text-white">{team.founded}</div>
            </div>
            
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Sport</div>
              <div className="font-medium text-gray-900 dark:text-white capitalize">{team.sport}</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full btn-secondary flex items-center justify-center space-x-2">
              <ExternalLink className="w-4 h-4" />
              <span>Official Website</span>
            </button>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {/* Recent Matches */}
          {teamMatches.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span>Recent & Upcoming Matches</span>
              </h3>
              <div className="space-y-4">
                {teamMatches.slice(0, 3).map((match) => (
                  <LiveMatchCard 
                    key={match.id} 
                    match={match} 
                    isLive={match.status === 'Live'} 
                  />
                ))}
              </div>
            </div>
          )}

          {/* Team News */}
          {teamNews.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Latest News
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teamNews.slice(0, 4).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Players */}
      {teamPlayers.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span>Team Players</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamDetail;
