import React, { useState } from 'react';
import { Calendar, ExternalLink, Heart, MessageCircle, Share2 } from 'lucide-react';
import Card from './Card';
import { formatDistanceToNow } from 'date-fns';
import { useApp } from '../contexts/hooks';

const NewsCard = ({ article, onClick }) => {
  const { toggleLikeArticle, getArticleComments } = useApp();
  const [showComments, setShowComments] = useState(false);

  const formatDate = (dateString) => {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  };

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeArticle(article.id);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href
      });
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const getSportColor = (sport) => {
    const colors = {
      football: 'bg-green-500',
      basketball: 'bg-orange-500',
      cricket: 'bg-blue-500',
      tennis: 'bg-yellow-500',
      hockey: 'bg-purple-500',
      baseball: 'bg-red-500',
    };
    return colors[sport] || 'bg-gray-500';
  };

  return (
    <Card 
      className="group overflow-hidden" 
      onClick={onClick}
      padding={false}
    >
      {/* Image */}
      <div className="relative">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${getSportColor(article.sport)}`}>
            {article.sport.charAt(0).toUpperCase() + article.sport.slice(1)}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <ExternalLink className="w-4 h-4 text-white opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
          {article.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {article.summary}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          <span className="font-medium">{article.source}</span>
        </div>

        {/* Social Interactions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 text-xs font-medium transition-colors duration-200 ${
                article.isLiked
                  ? 'text-red-500'
                  : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${article.isLiked ? 'fill-current' : ''}`} />
              <span>{article.likes}</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
              className="flex items-center space-x-1 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{article.comments}</span>
            </button>
          </div>

          <button
            onClick={handleShare}
            className="p-2 text-gray-400 hover:text-primary-500 transition-colors duration-200"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800/50">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-4">
            Comments ({article.comments})
          </h4>
          <div className="space-y-3">
            {getArticleComments(article.id).map((comment) => (
              <div key={comment.id} className="flex space-x-3 p-3 bg-white dark:bg-gray-700 rounded-lg">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  className="w-6 h-6 rounded-full flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-medium text-gray-900 dark:text-white">
                      {comment.user.name}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 dark:text-gray-300">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default NewsCard;
