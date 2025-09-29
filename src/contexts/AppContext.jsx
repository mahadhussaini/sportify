import React, { createContext, useReducer, useEffect } from 'react';
import {
  sportsCategories,
  teams,
  players,
  liveMatches,
  upcomingMatches,
  newsArticles,
  highlights,
  comments,
  leagueStandings,
  tournamentBrackets,
  userActivity,
  notifications
} from '../data/mockData';

// Create context
const AppContext = createContext();

// Action types
const ActionTypes = {
  SET_THEME: 'SET_THEME',
  SET_ACTIVE_SPORT: 'SET_ACTIVE_SPORT',
  ADD_FAVORITE_TEAM: 'ADD_FAVORITE_TEAM',
  REMOVE_FAVORITE_TEAM: 'REMOVE_FAVORITE_TEAM',
  ADD_FAVORITE_PLAYER: 'ADD_FAVORITE_PLAYER',
  REMOVE_FAVORITE_PLAYER: 'REMOVE_FAVORITE_PLAYER',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_FILTER: 'SET_FILTER',
  UPDATE_LIVE_SCORES: 'UPDATE_LIVE_SCORES',
  TOGGLE_LIKE_ARTICLE: 'TOGGLE_LIKE_ARTICLE',
  TOGGLE_LIKE_HIGHLIGHT: 'TOGGLE_LIKE_HIGHLIGHT',
  ADD_COMMENT: 'ADD_COMMENT',
  TOGGLE_NOTIFICATION_READ: 'TOGGLE_NOTIFICATION_READ',
  MARK_ALL_NOTIFICATIONS_READ: 'MARK_ALL_NOTIFICATIONS_READ',
};

// Initial state
const initialState = {
  theme: 'light',
  activeSport: 'all',
  favoriteTeams: JSON.parse(localStorage.getItem('favoriteTeams') || '[]'),
  favoritePlayers: JSON.parse(localStorage.getItem('favoritePlayers') || '[]'),
  searchQuery: '',
  filters: {
    sport: 'all',
    date: 'all',
    category: 'all'
  },
  data: {
    sportsCategories,
    teams,
    players,
    liveMatches,
    upcomingMatches,
    newsArticles,
    highlights,
    comments,
    leagueStandings,
    tournamentBrackets,
    userActivity,
    notifications
  }
};

// Reducer function
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_THEME:
      return {
        ...state,
        theme: action.payload
      };

    case ActionTypes.SET_ACTIVE_SPORT:
      return {
        ...state,
        activeSport: action.payload
      };

    case ActionTypes.ADD_FAVORITE_TEAM: {
      const newFavoriteTeams = [...state.favoriteTeams, action.payload];
      localStorage.setItem('favoriteTeams', JSON.stringify(newFavoriteTeams));
      return {
        ...state,
        favoriteTeams: newFavoriteTeams
      };
    }

    case ActionTypes.REMOVE_FAVORITE_TEAM: {
      const filteredTeams = state.favoriteTeams.filter(id => id !== action.payload);
      localStorage.setItem('favoriteTeams', JSON.stringify(filteredTeams));
      return {
        ...state,
        favoriteTeams: filteredTeams
      };
    }

    case ActionTypes.ADD_FAVORITE_PLAYER: {
      const newFavoritePlayers = [...state.favoritePlayers, action.payload];
      localStorage.setItem('favoritePlayers', JSON.stringify(newFavoritePlayers));
      return {
        ...state,
        favoritePlayers: newFavoritePlayers
      };
    }

    case ActionTypes.REMOVE_FAVORITE_PLAYER: {
      const filteredPlayers = state.favoritePlayers.filter(id => id !== action.payload);
      localStorage.setItem('favoritePlayers', JSON.stringify(filteredPlayers));
      return {
        ...state,
        favoritePlayers: filteredPlayers
      };
    }

    case ActionTypes.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };

    case ActionTypes.SET_FILTER:
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.type]: action.payload.value
        }
      };

    case ActionTypes.UPDATE_LIVE_SCORES:
      return {
        ...state,
        data: {
          ...state.data,
          liveMatches: action.payload
        }
      };

    case ActionTypes.TOGGLE_LIKE_ARTICLE:
      return {
        ...state,
        data: {
          ...state.data,
          newsArticles: state.data.newsArticles.map(article =>
            article.id === action.payload
              ? {
                  ...article,
                  likes: article.isLiked ? article.likes - 1 : article.likes + 1,
                  isLiked: !article.isLiked
                }
              : article
          )
        }
      };

    case ActionTypes.TOGGLE_LIKE_HIGHLIGHT:
      return {
        ...state,
        data: {
          ...state.data,
          highlights: state.data.highlights.map(highlight =>
            highlight.id === action.payload
              ? {
                  ...highlight,
                  likes: highlight.isLiked ? highlight.likes - 1 : highlight.likes + 1,
                  isLiked: !highlight.isLiked
                }
              : highlight
          )
        }
      };

    case ActionTypes.ADD_COMMENT: {
      const newComment = {
        id: Date.now(),
        articleId: action.payload.articleId,
        user: {
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
        },
        content: action.payload.content,
        timestamp: new Date().toISOString(),
        likes: 0,
        replies: 0
      };
      return {
        ...state,
        data: {
          ...state.data,
          comments: [...state.data.comments, newComment],
          newsArticles: state.data.newsArticles.map(article =>
            article.id === action.payload.articleId
              ? { ...article, comments: article.comments + 1 }
              : article
          )
        }
      };
    }

    case ActionTypes.TOGGLE_NOTIFICATION_READ:
      return {
        ...state,
        data: {
          ...state.data,
          notifications: state.data.notifications.map(notification =>
            notification.id === action.payload
              ? { ...notification, read: !notification.read }
              : notification
          )
        }
      };

    case ActionTypes.MARK_ALL_NOTIFICATIONS_READ:
      return {
        ...state,
        data: {
          ...state.data,
          notifications: state.data.notifications.map(notification => ({
            ...notification,
            read: true
          }))
        }
      };

    default:
      return state;
  }
};

// Context Provider Component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Theme management
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch({ type: ActionTypes.SET_THEME, payload: savedTheme });
    } else {
      // Check system preference
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch({ type: ActionTypes.SET_THEME, payload: isDark ? 'dark' : 'light' });
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    localStorage.setItem('theme', state.theme);
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  // Simulate live score updates
  useEffect(() => {
    const interval = setInterval(() => {
      const updatedMatches = state.data.liveMatches.map(match => ({
        ...match,
        homeTeam: {
          ...match.homeTeam,
          score: match.homeTeam.score + Math.floor(Math.random() * 2)
        },
        awayTeam: {
          ...match.awayTeam,
          score: match.awayTeam.score + Math.floor(Math.random() * 2)
        }
      }));
      
      dispatch({ type: ActionTypes.UPDATE_LIVE_SCORES, payload: updatedMatches });
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [state.data.liveMatches]);

  // Action creators
  const toggleTheme = () => {
    dispatch({ 
      type: ActionTypes.SET_THEME, 
      payload: state.theme === 'light' ? 'dark' : 'light' 
    });
  };

  const setActiveSport = (sport) => {
    dispatch({ type: ActionTypes.SET_ACTIVE_SPORT, payload: sport });
  };

  const toggleFavoriteTeam = (teamId) => {
    if (state.favoriteTeams.includes(teamId)) {
      dispatch({ type: ActionTypes.REMOVE_FAVORITE_TEAM, payload: teamId });
    } else {
      dispatch({ type: ActionTypes.ADD_FAVORITE_TEAM, payload: teamId });
    }
  };

  const toggleFavoritePlayer = (playerId) => {
    if (state.favoritePlayers.includes(playerId)) {
      dispatch({ type: ActionTypes.REMOVE_FAVORITE_PLAYER, payload: playerId });
    } else {
      dispatch({ type: ActionTypes.ADD_FAVORITE_PLAYER, payload: playerId });
    }
  };

  const setSearchQuery = (query) => {
    dispatch({ type: ActionTypes.SET_SEARCH_QUERY, payload: query });
  };

  const setFilter = (type, value) => {
    dispatch({ type: ActionTypes.SET_FILTER, payload: { type, value } });
  };

  // Computed values
  const getFilteredTeams = () => {
    return state.data.teams.filter(team => {
      const matchesSport = state.filters.sport === 'all' || team.sport === state.filters.sport;
      const matchesSearch = team.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                           team.country.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchesSport && matchesSearch;
    });
  };

  const getFilteredPlayers = () => {
    return state.data.players.filter(player => {
      const matchesSport = state.filters.sport === 'all' || player.sport === state.filters.sport;
      const matchesSearch = player.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                           player.team.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                           player.country.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchesSport && matchesSearch;
    });
  };

  const getFilteredNews = () => {
    return state.data.newsArticles.filter(article => {
      const matchesSport = state.filters.sport === 'all' || article.sport === state.filters.sport;
      const matchesSearch = article.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                           article.summary.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchesSport && matchesSearch;
    });
  };

  const getFavoriteTeams = () => {
    return state.data.teams.filter(team => state.favoriteTeams.includes(team.id));
  };

  const getFavoritePlayers = () => {
    return state.data.players.filter(player => state.favoritePlayers.includes(player.id));
  };

  // Social action creators
  const toggleLikeArticle = (articleId) => {
    dispatch({ type: ActionTypes.TOGGLE_LIKE_ARTICLE, payload: articleId });
  };

  const toggleLikeHighlight = (highlightId) => {
    dispatch({ type: ActionTypes.TOGGLE_LIKE_HIGHLIGHT, payload: highlightId });
  };

  const addComment = (articleId, content) => {
    dispatch({
      type: ActionTypes.ADD_COMMENT,
      payload: { articleId, content }
    });
  };

  const toggleNotificationRead = (notificationId) => {
    dispatch({ type: ActionTypes.TOGGLE_NOTIFICATION_READ, payload: notificationId });
  };

  const markAllNotificationsRead = () => {
    dispatch({ type: ActionTypes.MARK_ALL_NOTIFICATIONS_READ });
  };

  // Computed values for social features
  const getArticleComments = (articleId) => {
    return state.data.comments.filter(comment => comment.articleId === articleId);
  };

  const getUnreadNotificationsCount = () => {
    return state.data.notifications.filter(notification => !notification.read).length;
  };

  const value = {
    ...state,
    toggleTheme,
    setActiveSport,
    toggleFavoriteTeam,
    toggleFavoritePlayer,
    setSearchQuery,
    setFilter,
    getFilteredTeams,
    getFilteredPlayers,
    getFilteredNews,
    getFavoriteTeams,
    getFavoritePlayers,
    // Social features
    toggleLikeArticle,
    toggleLikeHighlight,
    addComment,
    toggleNotificationRead,
    markAllNotificationsRead,
    getArticleComments,
    getUnreadNotificationsCount
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
