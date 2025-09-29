// Mock data for the Sports Base App

export const sportsCategories = [
  { id: 'football', name: 'Football', icon: '⚽', color: 'bg-green-500' },
  { id: 'basketball', name: 'Basketball', icon: '🏀', color: 'bg-orange-500' },
  { id: 'cricket', name: 'Cricket', icon: '🏏', color: 'bg-blue-500' },
  { id: 'tennis', name: 'Tennis', icon: '🎾', color: 'bg-yellow-500' },
  { id: 'hockey', name: 'Hockey', icon: '🏒', color: 'bg-purple-500' },
  { id: 'baseball', name: 'Baseball', icon: '⚾', color: 'bg-red-500' },
];

export const teams = [
  {
    id: 1,
    name: 'Manchester United',
    sport: 'football',
    logo: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=64&h=64&fit=crop&crop=center',
    country: 'England',
    founded: 1878,
    stadium: 'Old Trafford',
    description: 'One of the most successful football clubs in the world.',
    stats: {
      wins: 156,
      losses: 45,
      draws: 32,
      goals: 287,
    }
  },
  {
    id: 2,
    name: 'Los Angeles Lakers',
    sport: 'basketball',
    logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=64&h=64&fit=crop&crop=center',
    country: 'USA',
    founded: 1947,
    stadium: 'Crypto.com Arena',
    description: 'Legendary NBA franchise with 17 championships.',
    stats: {
      wins: 189,
      losses: 67,
      points: 5672,
      rebounds: 2341,
    }
  },
  {
    id: 3,
    name: 'Mumbai Indians',
    sport: 'cricket',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=64&h=64&fit=crop&crop=center',
    country: 'India',
    founded: 2008,
    stadium: 'Wankhede Stadium',
    description: 'Most successful IPL franchise with 5 titles.',
    stats: {
      wins: 134,
      losses: 89,
      runs: 25678,
      wickets: 756,
    }
  },
];

export const players = [
  {
    id: 1,
    name: 'Cristiano Ronaldo',
    sport: 'football',
    team: 'Al Nassr',
    position: 'Forward',
    age: 39,
    country: 'Portugal',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center',
    stats: {
      goals: 850,
      assists: 234,
      matches: 1180,
      trophies: 32,
    },
    achievements: [
      '5x Ballon d\'Or',
      '5x Champions League winner',
      'European Championship winner',
      'Nations League winner'
    ]
  },
  {
    id: 2,
    name: 'LeBron James',
    sport: 'basketball',
    team: 'Los Angeles Lakers',
    position: 'Small Forward',
    age: 39,
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=200&h=200&fit=crop&crop=center',
    stats: {
      points: 38652,
      rebounds: 10210,
      assists: 10420,
      games: 1421,
    },
    achievements: [
      '4x NBA Champion',
      '4x Finals MVP',
      '4x NBA MVP',
      '19x NBA All-Star'
    ]
  },
  {
    id: 3,
    name: 'Virat Kohli',
    sport: 'cricket',
    team: 'Royal Challengers Bangalore',
    position: 'Batsman',
    age: 35,
    country: 'India',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=200&h=200&fit=crop&crop=center',
    stats: {
      runs: 25582,
      centuries: 76,
      matches: 515,
      average: 53.62,
    },
    achievements: [
      'World Cup winner 2023',
      'ICC ODI Player of the Year',
      'Wisden Leading Cricketer',
      'Khel Ratna Award'
    ]
  },
];

export const liveMatches = [
  {
    id: 1,
    sport: 'football',
    homeTeam: { name: 'Manchester United', logo: '🔴', score: 2 },
    awayTeam: { name: 'Liverpool', logo: '🔴', score: 1 },
    status: 'Live',
    time: '78\'',
    league: 'Premier League',
    stadium: 'Old Trafford'
  },
  {
    id: 2,
    sport: 'basketball',
    homeTeam: { name: 'Lakers', logo: '💜', score: 98 },
    awayTeam: { name: 'Warriors', logo: '💛', score: 102 },
    status: 'Live',
    time: 'Q4 2:45',
    league: 'NBA',
    stadium: 'Crypto.com Arena'
  },
  {
    id: 3,
    sport: 'cricket',
    homeTeam: { name: 'India', logo: '🇮🇳', score: '287/4' },
    awayTeam: { name: 'Australia', logo: '🇦🇺', score: '156/8' },
    status: 'Live',
    time: 'Over 35.2',
    league: 'ODI Series',
    stadium: 'Wankhede Stadium'
  },
];

export const upcomingMatches = [
  {
    id: 4,
    sport: 'football',
    homeTeam: { name: 'Real Madrid', logo: '⚪' },
    awayTeam: { name: 'Barcelona', logo: '🔵' },
    date: '2025-10-01',
    time: '20:00',
    league: 'La Liga',
    stadium: 'Santiago Bernabéu'
  },
  {
    id: 5,
    sport: 'basketball',
    homeTeam: { name: 'Boston Celtics', logo: '🍀' },
    awayTeam: { name: 'Miami Heat', logo: '🔥' },
    date: '2025-10-02',
    time: '19:30',
    league: 'NBA',
    stadium: 'TD Garden'
  },
  {
    id: 6,
    sport: 'tennis',
    homeTeam: { name: 'Novak Djokovic', logo: '🎾' },
    awayTeam: { name: 'Rafael Nadal', logo: '🎾' },
    date: '2025-10-03',
    time: '15:00',
    league: 'ATP Masters',
    stadium: 'Centre Court'
  },
];

export const newsArticles = [
  {
    id: 1,
    title: 'Manchester United Signs New Star Player',
    summary: 'The Red Devils complete a major signing ahead of the new season.',
    sport: 'football',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=200&fit=crop&crop=center',
    publishedAt: '2025-09-29T10:00:00Z',
    source: 'Sports News',
    likes: 1247,
    comments: 89,
    isLiked: false,
    content: 'Manchester United has completed the signing of Brazilian star player Neymar Jr. in a record-breaking £200 million transfer deal. The move is expected to strengthen United\'s attacking options for the upcoming season. Neymar, who previously played for PSG, brings world-class talent and experience to Old Trafford. Fans are excited about the new era under the new management.',
    tags: ['transfer', 'manchester united', 'neymar', 'football']
  },
  {
    id: 2,
    title: 'LeBron James Breaks Another Record',
    summary: 'The Lakers superstar continues to make history in the NBA.',
    sport: 'basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop&crop=center',
    publishedAt: '2025-09-29T08:30:00Z',
    source: 'Basketball Today',
    likes: 2156,
    comments: 142,
    isLiked: false,
    content: 'LeBron James has become the all-time leading scorer in NBA history, surpassing Kareem Abdul-Jabbar\'s long-standing record. The 39-year-old Lakers star achieved this milestone during last night\'s game against the Warriors. James\'s incredible career continues to defy age, showcasing his remarkable longevity and skill in professional basketball.',
    tags: ['record', 'lebron james', 'nba', 'basketball']
  },
  {
    id: 3,
    title: 'Cricket World Cup Updates',
    summary: 'Latest updates from the ongoing cricket world cup tournament.',
    sport: 'cricket',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=200&fit=crop&crop=center',
    publishedAt: '2025-09-29T12:15:00Z',
    source: 'Cricket Central',
    likes: 892,
    comments: 67,
    isLiked: false,
    content: 'The ICC Cricket World Cup 2025 is heating up with India\'s dominant performance in the group stages. Virat Kohli\'s century against Australia has put India in a strong position to advance to the knockout rounds. The tournament has seen some incredible performances from emerging talents, making this one of the most exciting World Cups in recent memory.',
    tags: ['world cup', 'cricket', 'india', 'virat kohli']
  },
  {
    id: 4,
    title: 'Tennis Grand Slam Preview',
    summary: 'What to expect from the upcoming tennis grand slam tournament.',
    sport: 'tennis',
    image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=200&fit=crop&crop=center',
    publishedAt: '2025-09-29T14:45:00Z',
    source: 'Tennis World',
    likes: 634,
    comments: 45,
    isLiked: false,
    content: 'The upcoming Wimbledon tournament promises to be one of the most competitive in recent years. With Novak Djokovic aiming for his 25th Grand Slam title and young stars like Carlos Alcaraz and Jannik Sinner showing tremendous potential, fans can expect high-quality tennis throughout the two-week event. Weather conditions and court preparation will play crucial roles in determining the champions.',
    tags: ['wimbledon', 'grand slam', 'tennis', 'djokovic']
  },
];

export const highlights = [
  {
    id: 1,
    title: 'Best Goals of the Week',
    sport: 'football',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop&crop=center',
    duration: '3:45',
    views: '1.2M',
    likes: 542,
    isLiked: false
  },
  {
    id: 2,
    title: 'Top 10 NBA Dunks',
    sport: 'basketball',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300&h=200&fit=crop&crop=center',
    duration: '5:20',
    views: '890K',
    likes: 723,
    isLiked: false
  },
  {
    id: 3,
    title: 'Cricket Catches Compilation',
    sport: 'cricket',
    thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=300&h=200&fit=crop&crop=center',
    duration: '4:15',
    views: '654K',
    likes: 398,
    isLiked: false
  },
];

export const comments = [
  // Comments for news article 1
  {
    id: 1,
    articleId: 1,
    user: {
      name: 'Football Fan',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    content: 'Finally! United needed this signing. Neymar will be a game-changer.',
    timestamp: '2025-09-29T11:30:00Z',
    likes: 45,
    replies: 3
  },
  {
    id: 2,
    articleId: 1,
    user: {
      name: 'Sports Analyst',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    },
    content: '£200M is a lot, but Neymar\'s talent justifies it. Can\'t wait to see him at Old Trafford!',
    timestamp: '2025-09-29T12:15:00Z',
    likes: 23,
    replies: 1
  },
  // Comments for news article 2
  {
    id: 3,
    articleId: 2,
    user: {
      name: 'Basketball Legend',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'
    },
    content: 'LeBron is a GOAT! Breaking Kareem\'s record is unbelievable. The man is timeless.',
    timestamp: '2025-09-29T09:45:00Z',
    likes: 156,
    replies: 8
  },
  {
    id: 4,
    articleId: 2,
    user: {
      name: 'NBA Fan',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    content: 'Historic moment! LeBron deserves all the respect in the world.',
    timestamp: '2025-09-29T10:20:00Z',
    likes: 89,
    replies: 2
  }
];

export const leagueStandings = {
  football: {
    premierLeague: [
      { position: 1, team: 'Manchester City', played: 10, won: 8, drawn: 1, lost: 1, goalsFor: 28, goalsAgainst: 8, goalDifference: 20, points: 25 },
      { position: 2, team: 'Arsenal', played: 10, won: 7, drawn: 2, lost: 1, goalsFor: 25, goalsAgainst: 9, goalDifference: 16, points: 23 },
      { position: 3, team: 'Manchester United', played: 10, won: 7, drawn: 1, lost: 2, goalsFor: 22, goalsAgainst: 10, goalDifference: 12, points: 22 },
      { position: 4, team: 'Liverpool', played: 10, won: 6, drawn: 3, lost: 1, goalsFor: 24, goalsAgainst: 12, goalDifference: 12, points: 21 },
      { position: 5, team: 'Chelsea', played: 10, won: 6, drawn: 2, lost: 2, goalsFor: 20, goalsAgainst: 11, goalDifference: 9, points: 20 }
    ],
    laLiga: [
      { position: 1, team: 'Real Madrid', played: 10, won: 8, drawn: 1, lost: 1, goalsFor: 26, goalsAgainst: 7, goalDifference: 19, points: 25 },
      { position: 2, team: 'Barcelona', played: 10, won: 7, drawn: 2, lost: 1, goalsFor: 24, goalsAgainst: 8, goalDifference: 16, points: 23 },
      { position: 3, team: 'Atletico Madrid', played: 10, won: 6, drawn: 3, lost: 1, goalsFor: 19, goalsAgainst: 9, goalDifference: 10, points: 21 }
    ]
  },
  basketball: {
    nba: [
      { position: 1, team: 'Boston Celtics', played: 15, won: 12, lost: 3, winPercentage: 0.800, points: 127.5 },
      { position: 2, team: 'Milwaukee Bucks', played: 14, won: 11, lost: 3, winPercentage: 0.786, points: 125.2 },
      { position: 3, team: 'Los Angeles Lakers', played: 15, won: 10, lost: 5, winPercentage: 0.667, points: 122.8 },
      { position: 4, team: 'Golden State Warriors', played: 14, won: 9, lost: 5, winPercentage: 0.643, points: 120.1 },
      { position: 5, team: 'Phoenix Suns', played: 15, won: 9, lost: 6, winPercentage: 0.600, points: 118.9 }
    ]
  },
  cricket: {
    ipl: [
      { position: 1, team: 'Mumbai Indians', played: 5, won: 4, lost: 1, noResult: 0, points: 8, nrr: 0.567 },
      { position: 2, team: 'Chennai Super Kings', played: 5, won: 4, lost: 1, noResult: 0, points: 8, nrr: 0.523 },
      { position: 3, team: 'Royal Challengers Bangalore', played: 5, won: 3, lost: 2, noResult: 0, points: 6, nrr: 0.411 }
    ]
  }
};

export const tournamentBrackets = {
  championsLeague: {
    round: 'Quarter Finals',
    matches: [
      {
        id: 1,
        homeTeam: { name: 'Real Madrid', score: null },
        awayTeam: { name: 'Manchester City', score: null },
        date: '2025-04-15',
        time: '21:00',
        stadium: 'Santiago Bernabéu'
      },
      {
        id: 2,
        homeTeam: { name: 'Bayern Munich', score: null },
        awayTeam: { name: 'PSG', score: null },
        date: '2025-04-16',
        time: '21:00',
        stadium: 'Allianz Arena'
      }
    ]
  },
  nbaPlayoffs: {
    round: 'Western Conference Semifinals',
    series: [
      {
        id: 1,
        teams: ['Lakers', 'Warriors'],
        score: '2-1',
        nextGame: '2025-05-20',
        winner: null
      },
      {
        id: 2,
        teams: ['Suns', 'Clippers'],
        score: '1-2',
        nextGame: '2025-05-22',
        winner: null
      }
    ]
  }
};

export const userActivity = [
  {
    id: 1,
    type: 'like',
    user: 'You',
    action: 'liked',
    target: 'LeBron James Breaks Another Record',
    targetType: 'article',
    timestamp: '2025-09-29T15:30:00Z'
  },
  {
    id: 2,
    type: 'favorite',
    user: 'You',
    action: 'added to favorites',
    target: 'Manchester United',
    targetType: 'team',
    timestamp: '2025-09-29T14:20:00Z'
  },
  {
    id: 3,
    type: 'comment',
    user: 'You',
    action: 'commented on',
    target: 'Transfer News: Major Signings',
    targetType: 'article',
    timestamp: '2025-09-29T13:45:00Z'
  },
  {
    id: 4,
    type: 'follow',
    user: 'You',
    action: 'started following',
    target: 'Cristiano Ronaldo',
    targetType: 'player',
    timestamp: '2025-09-29T12:10:00Z'
  }
];

export const notifications = [
  {
    id: 1,
    type: 'match',
    title: 'Live Match Alert',
    message: 'Manchester United vs Liverpool is now live!',
    timestamp: '2025-09-29T16:00:00Z',
    read: false,
    priority: 'high'
  },
  {
    id: 2,
    type: 'news',
    title: 'Breaking News',
    message: 'New transfer record set for Brazilian star',
    timestamp: '2025-09-29T14:30:00Z',
    read: false,
    priority: 'medium'
  },
  {
    id: 3,
    type: 'reminder',
    title: 'Match Reminder',
    message: 'Your favorite team plays in 1 hour',
    timestamp: '2025-09-29T13:00:00Z',
    read: true,
    priority: 'low'
  }
];
