import React, { useState } from 'react';
import { Trophy, TrendingUp, Target, Users } from 'lucide-react';
import { useApp } from '../contexts/hooks';
import Card from '../components/Card';

const Standings = () => {
  const { data, sportsCategories } = useApp();
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedLeague, setSelectedLeague] = useState('premierLeague');

  const getStandingsData = () => {
    if (!data.leagueStandings[selectedSport]) return [];
    return data.leagueStandings[selectedSport][selectedLeague] || [];
  };

  const getAvailableLeagues = () => {
    if (!data.leagueStandings[selectedSport]) return [];
    return Object.keys(data.leagueStandings[selectedSport]);
  };

  const formatLeagueName = (leagueKey) => {
    const names = {
      premierLeague: 'Premier League',
      laLiga: 'La Liga',
      nba: 'NBA',
      ipl: 'IPL'
    };
    return names[leagueKey] || leagueKey;
  };

  const standings = getStandingsData();
  const availableLeagues = getAvailableLeagues();

  const getPositionColor = (position) => {
    if (position <= 4) return 'text-green-600 bg-green-50 dark:bg-green-900/20';
    if (position <= 6) return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20';
    if (position >= standings.length - 2) return 'text-red-600 bg-red-50 dark:bg-red-900/20';
    return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <span>League Standings</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Current league positions and tournament brackets
          </p>
        </div>
      </div>

      {/* Sport and League Selection */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Sport
            </label>
            <select
              value={selectedSport}
              onChange={(e) => {
                setSelectedSport(e.target.value);
                setSelectedLeague(getAvailableLeagues()[0] || '');
              }}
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
              League
            </label>
            <select
              value={selectedLeague}
              onChange={(e) => setSelectedLeague(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              {availableLeagues.map((league) => (
                <option key={league} value={league}>
                  {formatLeagueName(league)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Standings Table */}
      {standings.length > 0 ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Pos
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Team
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    P
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    W
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    D
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    L
                  </th>
                  {selectedSport === 'football' && (
                    <>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        GF
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        GA
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        GD
                      </th>
                    </>
                  )}
                  {selectedSport === 'basketball' && (
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      PPG
                    </th>
                  )}
                  {selectedSport === 'cricket' && (
                    <>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        NRR
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        PTS
                      </th>
                    </>
                  )}
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    PTS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {standings.map((team) => (
                  <tr key={team.position} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${getPositionColor(team.position)}`}>
                        {team.position}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-xs">
                            {team.team.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {team.team}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                      {team.played}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                      {team.won}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                      {team.drawn || team.lost || 0}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                      {team.lost || 0}
                    </td>
                    {selectedSport === 'football' && (
                      <>
                        <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                          {team.goalsFor}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                          {team.goalsAgainst}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                          {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
                        </td>
                      </>
                    )}
                    {selectedSport === 'basketball' && (
                      <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                        {team.points?.toFixed(1)}
                      </td>
                    )}
                    {selectedSport === 'cricket' && (
                      <>
                        <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                          {team.nrr?.toFixed(3)}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                          {team.points}
                        </td>
                      </>
                    )}
                    <td className="px-4 py-4 whitespace-nowrap text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        team.position <= 4
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : team.position <= 6
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {team.points || team.won * 3 + (team.drawn || 0)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No Standings Available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Standings data is not available for the selected sport and league.
            </p>
          </div>
        </Card>
      )}

      {/* Tournament Brackets */}
      {data.tournamentBrackets && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2">
            <Target className="w-6 h-6 text-primary-500" />
            <span>Tournament Brackets</span>
          </h2>

          {Object.entries(data.tournamentBrackets).map(([tournamentKey, tournament]) => (
            <Card key={tournamentKey} className="mb-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {tournamentKey === 'championsLeague' ? 'UEFA Champions League' : 'NBA Playoffs'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Current Round: {tournament.round}
                </p>
              </div>

              {tournament.matches ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tournament.matches.map((match) => (
                    <div key={match.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="text-center mb-4">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(match.date).toLocaleDateString()} at {match.time}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {match.stadium}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                          <span className="font-medium">{match.homeTeam.name}</span>
                          <span className="text-lg font-bold">-</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                          <span className="font-medium">{match.awayTeam.name}</span>
                          <span className="text-lg font-bold">-</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : tournament.series ? (
                <div className="space-y-4">
                  {tournament.series.map((series) => (
                    <div key={series.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4">
                          <span className="font-medium">{series.teams[0]}</span>
                          <span className="text-gray-500">vs</span>
                          <span className="font-medium">{series.teams[1]}</span>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {series.score}
                        </span>
                      </div>

                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Next Game: {new Date(series.nextGame).toLocaleDateString()}
                      </div>

                      {series.winner && (
                        <div className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
                          Winner: {series.winner}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Standings;
