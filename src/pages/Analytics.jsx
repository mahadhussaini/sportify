import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { BarChart3, TrendingUp, Users, Target, Calendar, Award } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';

const Analytics = () => {
  const { sportsCategories } = useApp();
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedMetric, setSelectedMetric] = useState('performance');

  // Sample analytics data
  const performanceData = [
    { month: 'Jan', goals: 12, assists: 8, matches: 15 },
    { month: 'Feb', goals: 15, assists: 10, matches: 18 },
    { month: 'Mar', goals: 18, assists: 12, matches: 20 },
    { month: 'Apr', goals: 22, assists: 15, matches: 22 },
    { month: 'May', goals: 25, assists: 18, matches: 25 },
    { month: 'Jun', goals: 20, assists: 16, matches: 20 }
  ];

  const teamStatsData = [
    { team: 'Manchester City', wins: 28, draws: 4, losses: 6 },
    { team: 'Arsenal', wins: 26, draws: 6, losses: 6 },
    { team: 'Manchester Utd', wins: 25, draws: 8, losses: 5 },
    { team: 'Liverpool', wins: 24, draws: 9, losses: 5 },
    { team: 'Chelsea', wins: 22, draws: 11, losses: 5 }
  ];

  const sportDistributionData = [
    { name: 'Football', value: 45, color: '#10B981' },
    { name: 'Basketball', value: 30, color: '#F59E0B' },
    { name: 'Cricket', value: 15, color: '#3B82F6' },
    { name: 'Tennis', value: 7, color: '#EAB308' },
    { name: 'Other', value: 3, color: '#6B7280' }
  ];

  const playerRankingData = [
    { name: 'Cristiano Ronaldo', goals: 850, assists: 234, rating: 9.2 },
    { name: 'Lionel Messi', goals: 780, assists: 320, rating: 9.1 },
    { name: 'Kylian Mbappé', goals: 220, assists: 95, rating: 8.9 },
    { name: 'Erling Haaland', goals: 180, assists: 45, rating: 8.8 },
    { name: 'Kevin De Bruyne', goals: 120, assists: 180, rating: 8.7 }
  ];

  const COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#EAB308', '#6B7280'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
            <BarChart3 className="w-8 h-8 text-primary-500" />
            <span>Analytics Dashboard</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Performance insights and statistical analysis
          </p>
        </div>
      </div>

      {/* Controls */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Sport
            </label>
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              {sportsCategories.map((sport) => (
                <option key={sport.id} value={sport.id}>
                  {sport.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Metric
            </label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="performance">Performance Trends</option>
              <option value="teams">Team Statistics</option>
              <option value="players">Player Rankings</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              85%
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Win Rate</div>
            <div className="text-xs text-green-600 mt-1">+12% from last month</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              2.4
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Goals per Game</div>
            <div className="text-xs text-blue-600 mt-1">+0.3 from last month</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              1,247
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Active Users</div>
            <div className="text-xs text-purple-600 mt-1">+8% from last week</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              23
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">Achievements</div>
            <div className="text-xs text-yellow-600 mt-1">+5 this season</div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trends */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Performance Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="goals"
                stroke="#10B981"
                strokeWidth={2}
                name="Goals"
              />
              <Line
                type="monotone"
                dataKey="assists"
                stroke="#3B82F6"
                strokeWidth={2}
                name="Assists"
              />
              <Line
                type="monotone"
                dataKey="matches"
                stroke="#F59E0B"
                strokeWidth={2}
                name="Matches"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Team Statistics */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Team Performance Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamStatsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="team" stroke="#6B7280" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Legend />
              <Bar dataKey="wins" fill="#10B981" name="Wins" />
              <Bar dataKey="draws" fill="#F59E0B" name="Draws" />
              <Bar dataKey="losses" fill="#EF4444" name="Losses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Sport Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Content Distribution by Sport
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sportDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sportDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Players */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Top Player Rankings
          </h3>
          <div className="space-y-4">
            {playerRankingData.map((player, index) => (
              <div key={player.name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-amber-600 text-white' :
                    'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {player.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {player.goals} goals • {player.assists} assists
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {player.rating}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Rating
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Additional Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Match Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Total Matches</span>
              <span className="font-medium">1,247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Live Matches</span>
              <span className="font-medium text-red-500">23</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Completed</span>
              <span className="font-medium text-green-500">1,189</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Postponed</span>
              <span className="font-medium text-yellow-500">35</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Engagement
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Daily Active Users</span>
              <span className="font-medium">8,542</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Articles Read</span>
              <span className="font-medium">12,847</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Comments Posted</span>
              <span className="font-medium">3,291</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Shares</span>
              <span className="font-medium">1,567</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Popular Content
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Football News</span>
              <span className="font-medium">45%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Live Scores</span>
              <span className="font-medium">32%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Player Profiles</span>
              <span className="font-medium">15%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Standings</span>
              <span className="font-medium">8%</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
