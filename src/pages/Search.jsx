import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Grid, List, X } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import TeamCard from '../components/TeamCard';
import PlayerCard from '../components/PlayerCard';
import NewsCard from '../components/NewsCard';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const {
    data,
    sportsCategories,
    searchQuery,
    setSearchQuery,
    filters,
    setFilter
  } = useApp();
  
  const [viewMode, setViewMode] = useState('grid');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (query) {
      setSearchQuery(query);
    }
  }, [query, setSearchQuery]);

  // Search across all content types
  const searchResults = {
    teams: data.teams.filter(team => {
      const matchesQuery = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          team.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          team.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSport = filters.sport === 'all' || team.sport === filters.sport;
      return matchesQuery && matchesSport;
    }),
    players: data.players.filter(player => {
      const matchesQuery = player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          player.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          player.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          player.position.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSport = filters.sport === 'all' || player.sport === filters.sport;
      return matchesQuery && matchesSport;
    }),
    news: data.newsArticles.filter(article => {
      const matchesQuery = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.source.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSport = filters.sport === 'all' || article.sport === filters.sport;
      return matchesQuery && matchesSport;
    })
  };

  const totalResults = searchResults.teams.length + searchResults.players.length + searchResults.news.length;

  const filterOptions = [
    { id: 'all', label: 'All Results', count: totalResults },
    { id: 'teams', label: 'Teams', count: searchResults.teams.length },
    { id: 'players', label: 'Players', count: searchResults.players.length },
    { id: 'news', label: 'News', count: searchResults.news.length },
  ];

  const getFilteredResults = () => {
    switch (activeFilter) {
      case 'teams':
        return { teams: searchResults.teams, players: [], news: [] };
      case 'players':
        return { teams: [], players: searchResults.players, news: [] };
      case 'news':
        return { teams: [], players: [], news: searchResults.news };
      default:
        return searchResults;
    }
  };

  const filteredResults = getFilteredResults();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Search Results
          </h1>
          {searchQuery && (
            <p className="text-gray-600 dark:text-gray-400">
              {totalResults} results for "{searchQuery}"
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          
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

      {/* Filters Panel */}
      {showFilters && (
        <Card>
          <div className="space-y-4">
            {/* Content Type Filter */}
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Content Type</h3>
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2 ${
                      activeFilter === option.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className={`px-1.5 py-0.5 text-xs rounded-full ${
                      activeFilter === option.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                    }`}>
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sport Filter */}
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Sport</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilter('sport', 'all')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    filters.sport === 'all'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  All Sports
                </button>
                
                {sportsCategories.map((sport) => (
                  <button
                    key={sport.id}
                    onClick={() => setFilter('sport', sport.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2 ${
                      filters.sport === sport.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <span>{sport.icon}</span>
                    <span>{sport.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => {
                  setFilter('sport', 'all');
                  setActiveFilter('all');
                }}
                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center space-x-1"
              >
                <X className="w-4 h-4" />
                <span>Clear all filters</span>
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Search Results */}
      {!searchQuery ? (
        <Card>
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Start Searching
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Enter a search term to find teams, players, and news
            </p>
          </div>
        </Card>
      ) : totalResults === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No Results Found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              We couldn't find any results for "{searchQuery}". Try different keywords or filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilter('sport', 'all');
                setActiveFilter('all');
              }}
              className="btn-primary"
            >
              Clear Search
            </button>
          </div>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Teams Results */}
          {filteredResults.teams.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Teams ({filteredResults.teams.length})
              </h2>
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredResults.teams.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))}
              </div>
            </section>
          )}

          {/* Players Results */}
          {filteredResults.players.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Players ({filteredResults.players.length})
              </h2>
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredResults.players.map((player) => (
                  <PlayerCard key={player.id} player={player} />
                ))}
              </div>
            </section>
          )}

          {/* News Results */}
          {filteredResults.news.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                News ({filteredResults.news.length})
              </h2>
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredResults.news.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
