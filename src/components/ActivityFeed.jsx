import React from 'react';
import { Heart, User, Trophy, MessageCircle, Share2, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useApp } from '../contexts/hooks';
import Card from './Card';

const ActivityFeed = ({ limit = null, showHeader = true }) => {
  const { data } = useApp();

  const activities = limit ? data.userActivity.slice(0, limit) : data.userActivity;

  const getActivityIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-red-500" />;
      case 'favorite':
        return <Trophy className="w-4 h-4 text-yellow-500" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'follow':
        return <User className="w-4 h-4 text-green-500" />;
      case 'share':
        return <Share2 className="w-4 h-4 text-purple-500" />;
      default:
        return <Calendar className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'like':
        return 'border-red-500';
      case 'favorite':
        return 'border-yellow-500';
      case 'comment':
        return 'border-blue-500';
      case 'follow':
        return 'border-green-500';
      case 'share':
        return 'border-purple-500';
      default:
        return 'border-gray-500';
    }
  };

  return (
    <Card>
      {showHeader && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Recent Activity
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your latest interactions on Sportify
          </p>
        </div>
      )}

      <div className="space-y-4">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
            >
              {/* Activity Icon */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full border-2 ${getActivityColor(activity.type)} bg-white dark:bg-gray-800 flex items-center justify-center`}>
                {getActivityIcon(activity.type)}
              </div>

              {/* Activity Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.user}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.action}
                  </span>
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-400 truncate">
                    {activity.target}
                  </span>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No recent activity to show
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              Start interacting with content to see your activity here
            </p>
          </div>
        )}
      </div>

      {limit && activities.length > limit && (
        <div className="mt-6 text-center">
          <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
            View all activity
          </button>
        </div>
      )}
    </Card>
  );
};

export default ActivityFeed;
