import React, { useState } from 'react';
import { Heart, MessageCircle, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Comment = ({ comment }) => {
  const [showReplies, setShowReplies] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="flex space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
      {/* Avatar */}
      <img
        src={comment.user.avatar}
        alt={comment.user.name}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />

      {/* Comment Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <span className="font-medium text-gray-900 dark:text-white text-sm">
            {comment.user.name}
          </span>
          <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="w-3 h-3" />
            <span>{formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}</span>
          </div>
        </div>

        <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
          {comment.content}
        </p>

        {/* Comment Actions */}
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-1 text-xs font-medium transition-colors duration-200 ${
              isLiked
                ? 'text-red-500'
                : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart className={`w-3 h-3 ${isLiked ? 'fill-current' : ''}`} />
            <span>{comment.likes + (isLiked ? 1 : 0)}</span>
          </button>

          {comment.replies > 0 && (
            <button
              onClick={() => setShowReplies(!showReplies)}
              className="flex items-center space-x-1 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors duration-200"
            >
              <MessageCircle className="w-3 h-3" />
              <span>{comment.replies} replies</span>
            </button>
          )}
        </div>

        {/* Replies would go here if implemented */}
        {showReplies && comment.replies > 0 && (
          <div className="mt-3 pl-4 border-l-2 border-gray-200 dark:border-gray-600">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {comment.replies} replies hidden for demo
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Comment;
