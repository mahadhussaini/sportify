import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, Grid, List, Trophy, Users } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import TeamCard from '../components/TeamCard';
import PlayerCard from '../components/PlayerCard';

const Sports = () => {
  const { sportId } = useParams();
  const { data } = useApp();
  const { sportsCategories } = data;
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState('grid');

  // Get current sport or show all
  const currentSport = sportId ? sportsCategories.find(s => s.id === sportId) : null;
  
  // Filter data based on current sport
  const filteredTeams = data.teams.filter(team => 
    !sportId || team.sport === sportId
  );
  
  const filteredPlayers = data.players.filter(player => 
    !sportId || player.sport === sportId
  );

  const filteredNews = data.newsArticles.filter(article =>
    !sportId || article.sport === sportId
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Trophy },
    { id: 'teams', label: 'Teams', icon: Users, count: filteredTeams.length },
    { id: 'players', label: 'Players', icon: Users, count: filteredPlayers.length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {currentSport ? currentSport.name : 'All Sports'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {currentSport 
              ? `Explore teams, players, and news in ${currentSport.name.toLowerCase()}`
              : 'Discover all sports, teams, and players'}
          </p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewMode === 'grid' 
                ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewMode === 'list' 
                ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sports Categories (only when viewing all sports) */}
      {!sportId && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Sports Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sportsCategories.map((sport) => (
              <Link
                key={sport.id}
                to={`/sports/${sport.id}`}
                className="group"
              >
                <Card className="text-center hover:scale-105 transition-transform duration-200">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${sport.color} flex items-center justify-center text-white text-2xl`}>
                    {sport.icon}
                  </div>
                  <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {sport.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {data.teams.filter(t => t.sport === sport.id).length} teams
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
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
                <Icon className="w-4 h-4" />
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
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {filteredTeams.length}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">Teams</div>
                </div>
              </Card>
              
              <Card>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {filteredPlayers.length}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">Players</div>
                </div>
              </Card>
              
              <Card>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {filteredNews.length}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">News Articles</div>
                </div>
              </Card>
            </div>

            {/* Featured Teams */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Featured Teams
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTeams.slice(0, 6).map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            </div>

            {/* Top Players */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Top Players
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlayers.slice(0, 6).map((player) => (
                  <PlayerCard key={player.id} player={player} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'teams' && (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredTeams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        )}

        {activeTab === 'players' && (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sports;
