import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Heart, Share2, MessageCircle } from 'lucide-react';
import { useApp } from '../contexts/hooks';

const VideoPlayer = ({ highlight, onClose }) => {
  const { toggleLikeHighlight } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control actual video playback
  };

  const handleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeHighlight(highlight.id);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Video Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {highlight.title}
            </h3>
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
              <span>{highlight.views} views</span>
              <span>•</span>
              <span>{highlight.duration}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        {/* Video Content */}
        <div className="relative bg-black aspect-video">
          {/* Video Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src={highlight.thumbnail}
              alt={highlight.title}
              className="w-full h-full object-cover"
            />

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={handlePlayPause}
                className="w-16 h-16 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-200 group"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 ml-1" />
                ) : (
                  <Play className="w-8 h-8 ml-1 group-hover:scale-110 transition-transform duration-200" />
                )}
              </button>
            </div>

            {/* Video Controls Overlay (always shown for demo) */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-600 rounded-full h-1 mb-2">
                    <div
                      className="bg-red-500 h-1 rounded-full"
                      style={{ width: '30%' }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-white">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(180)}</span>
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handlePlayPause}
                      className="text-white hover:text-gray-300 transition-colors duration-200"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6" />
                      )}
                    </button>

                    <button
                      onClick={handleMute}
                      className="text-white hover:text-gray-300 transition-colors duration-200"
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>

                    <div className="text-white text-sm">
                      {isPlaying ? 'Playing' : 'Paused'}
                    </div>
                  </div>

                  <button className="text-white hover:text-gray-300 transition-colors duration-200">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
          </div>
        </div>

        {/* Video Info and Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-200 ${
                  highlight.isLiked
                    ? 'text-red-500'
                    : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${highlight.isLiked ? 'fill-current' : ''}`} />
                <span>{highlight.likes}</span>
              </button>

              <button className="flex items-center space-x-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors duration-200">
                <MessageCircle className="w-4 h-4" />
                <span>Comments</span>
              </button>
            </div>

            <button className="flex items-center space-x-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>

          {/* Description */}
          <div className="text-gray-700 dark:text-gray-300">
            <p className="mb-2">
              Watch the best highlights from this week's matches. Featuring incredible goals, saves, and moments that defined the games.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Uploaded 2 days ago
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
