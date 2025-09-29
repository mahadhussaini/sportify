# Sportify - Sports Hub Application

A comprehensive sports application built with React.js, Vite, and Tailwind CSS that serves as a hub for sports enthusiasts to follow multiple sports, teams, and players.

## 🏆 Features

### Core Features
- **Home Dashboard**: Trending sports news, highlights, and live scores
- **Sports Categories**: Browse Football, Cricket, Basketball, Tennis, Hockey, and Baseball
- **Teams & Players**: Detailed pages with stats, achievements, and information
- **Live Scores & Fixtures**: Real-time score updates and match schedules
- **Favorites System**: Follow favorite teams and players for personalized updates
- **Search & Filters**: Advanced search by sport, team, or player with filters
- **Dark/Light Mode**: Theme toggle with system preference detection

### UI/UX Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Components**: Cards, badges, grids for stats and listings
- **Smooth Navigation**: React Router with navbar and breadcrumbs
- **Interactive Elements**: Hover effects, animations, and transitions
- **Accessible Design**: Proper contrast ratios and keyboard navigation

### Technical Features
- **React Context API**: State management for favorites, theme, and filters
- **Local Storage**: Persistent favorites and theme preferences
- **Mock Data**: Comprehensive sports data structure
- **Component Architecture**: Reusable and modular components
- **Performance Optimized**: Efficient rendering and lazy loading

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sportify
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 📱 Pages & Features

### Home Page (`/`)
- Hero section with call-to-action buttons
- Sports categories quick access
- Live matches section
- Trending news grid
- Upcoming matches
- Video highlights

### Sports Page (`/sports` & `/sports/:sportId`)
- Overview with statistics
- Teams and players tabs
- Sport-specific filtering
- Grid/list view toggle

### Live Scores (`/live`)
- Real-time match updates
- Sport filtering
- Live and upcoming matches
- Match status indicators

### Team Detail (`/team/:teamId`)
- Team information and statistics
- Player roster
- Recent matches
- Related news
- Favorite toggle

### Player Detail (`/player/:playerId`)
- Player profile and stats
- Career achievements
- Performance metrics
- Related news

### Favorites (`/favorites`)
- Favorite teams and players
- Personalized news feed
- Quick stats overview
- Empty states for new users

### Profile (`/profile`)
- User settings and preferences
- Notification controls
- Theme management
- Activity history
- Data export options

### Search (`/search`)
- Global search functionality
- Filter by content type
- Sport-specific filtering
- Results categorization

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Lucide React**: Modern icon library
- **Date-fns**: Date formatting and manipulation

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx        # Base card component
│   ├── Navbar.jsx      # Navigation component
│   ├── Layout.jsx      # Page layout wrapper
│   ├── TeamCard.jsx    # Team display card
│   ├── PlayerCard.jsx  # Player display card
│   ├── NewsCard.jsx    # News article card
│   ├── LiveMatchCard.jsx # Match display card
│   └── LoadingSpinner.jsx # Loading indicator
├── contexts/           # React Context providers
│   └── AppContext.jsx  # Global state management
├── data/              # Mock data and constants
│   └── mockData.js    # Sports data structure
├── pages/             # Route components
│   ├── Home.jsx       # Landing page
│   ├── Sports.jsx     # Sports overview
│   ├── Live.jsx       # Live scores
│   ├── Favorites.jsx  # User favorites
│   ├── Profile.jsx    # User profile
│   ├── Search.jsx     # Search results
│   ├── TeamDetail.jsx # Team details
│   ├── PlayerDetail.jsx # Player details
│   └── NotFound.jsx   # 404 page
├── utils/             # Utility functions
└── App.jsx            # Main app component
```

## 🎨 Design System

### Colors
- **Primary**: Blue tones for main actions and highlights
- **Secondary**: Gray tones for secondary elements
- **Sport Colors**: Unique colors for each sport category
- **Status Colors**: Green for live, blue for upcoming, red for alerts

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Scales**: Responsive typography with Tailwind

### Components
- **Cards**: Consistent card design with hover effects
- **Buttons**: Primary and secondary button styles
- **Badges**: Sport and status indicators
- **Navigation**: Clean and accessible navigation

## 📊 Data Structure

The application uses a comprehensive mock data structure including:

### Sports Categories
- Football, Basketball, Cricket, Tennis, Hockey, Baseball
- Each with unique icons and color schemes

### Teams
- Basic information (name, country, founded, stadium)
- Statistics (wins, losses, goals, etc.)
- Sport-specific data structure

### Players
- Personal information (name, age, country, position)
- Career statistics (sport-specific metrics)
- Achievements and awards

### Matches
- Live and upcoming matches
- Team information and scores
- Venue and timing details

### News Articles
- Title, summary, and source
- Sport categorization
- Publication dates

## 🔄 State Management

The application uses React Context API for:

- **Theme Management**: Light/dark mode with persistence
- **Favorites**: Team and player favorites with local storage
- **Search & Filters**: Global search state and sport filters
- **Live Updates**: Simulated real-time score updates

## 🎯 Future Enhancements

### Planned Features
- Real API integration (ESPN, CricAPI, Football-Data API)
- User authentication and profiles
- Push notifications for live updates
- Community features and discussions
- Advanced analytics and charts
- Offline support with PWA
- Social sharing capabilities

### Technical Improvements
- Unit and integration testing
- Performance monitoring
- SEO optimization
- Accessibility improvements
- Mobile app development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from modern sports applications
- Icons by Lucide React
- Images from Unsplash (placeholder images)
- Tailwind CSS for the design system