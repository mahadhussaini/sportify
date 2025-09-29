import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Zap, Calendar, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';
import NewsCard from '../components/NewsCard';
import LiveMatchCard from '../components/LiveMatchCard';
import VideoPlayer from '../components/VideoPlayer';

const Home = () => {
  const { data } = useApp();
  const { sportsCategories } = data;
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Get featured content
  const featuredNews = data.newsArticles.slice(0, 4);
  const liveMatches = data.liveMatches.slice(0, 3);
  const upcomingMatches = data.upcomingMatches.slice(0, 3);
  const highlights = data.highlights.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Your Sports Hub
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Follow your favorite teams, players, and never miss a moment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/sports"
            className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Explore Sports
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            to="/live"
            className="inline-flex items-center px-6 py-3 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-colors duration-200"
          >
            <Zap className="w-4 h-4 mr-2" />
            Live Scores
          </Link>
        </div>
      </div>

      {/* Sports Categories Quick Access */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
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
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Live Matches */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Zap className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Live Matches
            </h2>
          </div>
          <Link
            to="/live"
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveMatches.map((match) => (
            <LiveMatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* Trending News */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Trending News
            </h2>
          </div>
          <Link
            to="/news"
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Upcoming Matches
            </h2>
          </div>
          <Link
            to="/fixtures"
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingMatches.map((match) => (
            <LiveMatchCard key={match.id} match={match} isLive={false} />
          ))}
        </div>
      </section>

      {/* Video Highlights */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Video Highlights
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight) => (
            <Card
              key={highlight.id}
              className="group overflow-hidden cursor-pointer"
              padding={false}
              onClick={() => setSelectedVideo(highlight)}
            >
              <div className="relative">
                <img
                  src={highlight.thumbnail}
                  alt={highlight.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2">
                    <h3 className="text-white font-medium text-sm mb-1">
                      {highlight.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-white/80">
                      <span>{highlight.duration}</span>
                      <span>{highlight.views} views</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <div className="w-0 h-0 border-l-[6px] border-l-gray-800 border-y-[4px] border-y-transparent ml-1" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer
          highlight={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
};

export default Home;
