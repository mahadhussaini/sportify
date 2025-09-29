import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Bell, 
  Moon, 
  Sun, 
  Heart, 
  Trophy, 
  BarChart3,
  Download,
  Share2,
  Edit
} from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import ActivityFeed from '../components/ActivityFeed';

const Profile = () => {
  const {
    theme,
    toggleTheme,
    favoriteTeams,
    favoritePlayers
  } = useApp();

  const [notifications, setNotifications] = useState({
    liveScores: true,
    favoriteTeams: true,
    breakingNews: false,
    matchReminders: true,
  });

  const [userProfile] = useState({
    name: 'Sports Fan',
    email: 'fan@sportify.com',
    joinedDate: '2025-01-15',
    favoriteTeam: 'Manchester United',
    favoriteSport: 'Football',
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const stats = {
    favoriteTeams: favoriteTeams.length,
    favoritePlayers: favoritePlayers.length,
    newsRead: 45,
    matchesWatched: 23,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Profile & Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account and preferences
          </p>
        </div>
      </div>

      {/* Profile Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              {userProfile.name.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {userProfile.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {userProfile.email}
            </p>
            <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <div>Joined: {new Date(userProfile.joinedDate).toLocaleDateString()}</div>
              <div>Favorite Sport: {userProfile.favoriteSport}</div>
              <div>Favorite Team: {userProfile.favoriteTeam}</div>
            </div>
            <button className="btn-primary mt-4 w-full flex items-center justify-center space-x-2">
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-6">
          <Card>
            <div className="text-center">
              <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stats.favoriteTeams}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Favorite Teams</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <User className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stats.favoritePlayers}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Favorite Players</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <BarChart3 className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stats.newsRead}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Articles Read</div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stats.matchesWatched}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Matches Watched</div>
            </div>
          </Card>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notification Settings */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <Bell className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notifications
            </h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {key === 'liveScores' && 'Get notified about live score updates'}
                    {key === 'favoriteTeams' && 'Updates about your favorite teams'}
                    {key === 'breakingNews' && 'Important sports news and announcements'}
                    {key === 'matchReminders' && 'Reminders for upcoming matches'}
                  </div>
                </div>
                <button
                  onClick={() => handleNotificationChange(key)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    value ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <Settings className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Appearance
            </h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  Dark Mode
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Switch between light and dark themes
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Data Management */}
      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <BarChart3 className="w-5 h-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Data Management
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </button>
          
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share Profile</span>
          </button>
          
          <button className="btn-secondary flex items-center justify-center space-x-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300">
            <Settings className="w-4 h-4" />
            <span>Clear Data</span>
          </button>
        </div>
      </Card>

      {/* Activity Feed */}
      <ActivityFeed limit={5} />
    </div>
  );
};

export default Profile;
