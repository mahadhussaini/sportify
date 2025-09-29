import React, { useState } from 'react';
import { Radio, Calendar, Filter, Zap } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import LiveMatchCard from '../components/LiveMatchCard';
import Card from '../components/Card';

const Live = () => {
  const { data } = useApp();
  const { sportsCategories } = data;
  const [selectedSport, setSelectedSport] = useState('all');
  
  // Filter matches by sport
  const filterMatches = (matches) => {
    if (selectedSport === 'all') return matches;
    return matches.filter(match => match.sport === selectedSport);
  };

  const liveMatches = filterMatches(data.liveMatches);
  const upcomingMatches = filterMatches(data.upcomingMatches);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
            <Zap className="w-8 h-8 text-red-500" />
            <span>Live Scores & Fixtures</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time updates and upcoming matches
          </p>
        </div>
      </div>

      {/* Sport Filter */}
      <Card>
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <span className="font-medium text-gray-900 dark:text-white">Filter by Sport:</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSport('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              selectedSport === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            All Sports
          </button>
          
          {sportsCategories.map((sport) => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2 ${
                selectedSport === sport.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <span>{sport.icon}</span>
              <span>{sport.name}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Live Matches */}
      <section>
        <div className="flex items-center space-x-2 mb-6">
          <Radio className="w-6 h-6 text-red-500 animate-pulse" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Live Matches
          </h2>
          <span className="bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 rounded-full text-sm font-medium">
            {liveMatches.length} Live
          </span>
        </div>
        
        {liveMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveMatches.map((match) => (
              <LiveMatchCard key={match.id} match={match} isLive={true} />
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-8">
              <Radio className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No Live Matches
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {selectedSport === 'all' 
                  ? 'There are no live matches at the moment.' 
                  : `No live ${sportsCategories.find(s => s.id === selectedSport)?.name} matches right now.`}
              </p>
            </div>
          </Card>
        )}
      </section>

      {/* Upcoming Matches */}
      <section>
        <div className="flex items-center space-x-2 mb-6">
          <Calendar className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Upcoming Matches
          </h2>
          <span className="bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full text-sm font-medium">
            {upcomingMatches.length} Scheduled
          </span>
        </div>
        
        {upcomingMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.map((match) => (
              <LiveMatchCard key={match.id} match={match} isLive={false} />
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No Upcoming Matches
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {selectedSport === 'all' 
                  ? 'No matches are scheduled at the moment.' 
                  : `No upcoming ${sportsCategories.find(s => s.id === selectedSport)?.name} matches scheduled.`}
              </p>
            </div>
          </Card>
        )}
      </section>

      {/* Quick Stats */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Today's Summary
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
                {data.liveMatches.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Live Matches</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {data.upcomingMatches.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Upcoming</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                {sportsCategories.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Sports Covered</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                24/7
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Live Updates</div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Live;
