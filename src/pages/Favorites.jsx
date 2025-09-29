import React, { useState } from 'react';
import { Heart, Users, User, TrendingUp, Bell } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import TeamCard from '../components/TeamCard';
import PlayerCard from '../components/PlayerCard';
import NewsCard from '../components/NewsCard';

const Favorites = () => {
  const {
    getFavoriteTeams,
    getFavoritePlayers,
    data
  } = useApp();
  
  const [activeTab, setActiveTab] = useState('overview');

  const favoriteTeamsList = getFavoriteTeams();
  const favoritePlayersList = getFavoritePlayers();
  
  // Get news related to favorite teams and players
  const getRelatedNews = () => {
    return data.newsArticles.filter(article => {
      const favoriteTeamNames = favoriteTeamsList.map(team => team.name.toLowerCase());
      const favoritePlayerNames = favoritePlayersList.map(player => player.name.toLowerCase());
      
      const titleLower = article.title.toLowerCase();
      const summaryLower = article.summary.toLowerCase();
      
      return favoriteTeamNames.some(teamName => 
        titleLower.includes(teamName) || summaryLower.includes(teamName)
      ) || favoritePlayerNames.some(playerName => 
        titleLower.includes(playerName.split(' ')[0]) || summaryLower.includes(playerName.split(' ')[0])
      );
    });
  };

  const relatedNews = getRelatedNews();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'teams', label: 'Teams', icon: Users, count: favoriteTeamsList.length },
    { id: 'players', label: 'Players', icon: User, count: favoritePlayersList.length },
  ];

  const EmptyState = ({ type, icon: IconComponent, title, description }) => {
    const IconToRender = IconComponent;
    return (
      <Card>
        <div className="text-center py-12">
          <IconToRender className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {description}
          </p>
          <button className="btn-primary">
            Explore {type}
          </button>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
            <Heart className="w-8 h-8 text-red-500" />
            <span>My Favorites</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Keep track of your favorite teams and players
          </p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <button className="btn-secondary flex items-center space-x-2">
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
              {favoriteTeamsList.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Favorite Teams</div>
          </div>
        </Card>
        
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {favoritePlayersList.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Favorite Players</div>
          </div>
        </Card>
        
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
              {relatedNews.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Related News</div>
          </div>
        </Card>
        
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {favoriteTeamsList.length + favoritePlayersList.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Total Favorites</div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    activeTab === tab.id
                      ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {(favoriteTeamsList.length === 0 && favoritePlayersList.length === 0) ? (
              <EmptyState
                type="Sports"
                icon={Heart}
                title="No Favorites Yet"
                description="Start following your favorite teams and players to get personalized updates and news."
              />
            ) : (
              <>
                {/* Recent Activity */}
                {relatedNews.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Latest News About Your Favorites
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {relatedNews.slice(0, 3).map((article) => (
                        <NewsCard key={article.id} article={article} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Favorite Teams Preview */}
                {favoriteTeamsList.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Favorite Teams
                      </h3>
                      {favoriteTeamsList.length > 3 && (
                        <button
                          onClick={() => setActiveTab('teams')}
                          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm"
                        >
                          View All ({favoriteTeamsList.length})
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favoriteTeamsList.slice(0, 3).map((team) => (
                        <TeamCard key={team.id} team={team} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Favorite Players Preview */}
                {favoritePlayersList.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Favorite Players
                      </h3>
                      {favoritePlayersList.length > 3 && (
                        <button
                          onClick={() => setActiveTab('players')}
                          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm"
                        >
                          View All ({favoritePlayersList.length})
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favoritePlayersList.slice(0, 3).map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === 'teams' && (
          <>
            {favoriteTeamsList.length === 0 ? (
              <EmptyState
                type="Teams"
                icon={Users}
                title="No Favorite Teams"
                description="Follow teams to get updates on their matches, news, and performance."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteTeamsList.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'players' && (
          <>
            {favoritePlayersList.length === 0 ? (
              <EmptyState
                type="Players"
                icon={User}
                title="No Favorite Players"
                description="Follow players to get updates on their performance, stats, and achievements."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritePlayersList.map((player) => (
                  <PlayerCard key={player.id} player={player} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Favorites;
