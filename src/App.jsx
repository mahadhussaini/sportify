import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sports from './pages/Sports';
import Live from './pages/Live';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Search from './pages/Search';
import TeamDetail from './pages/TeamDetail';
import PlayerDetail from './pages/PlayerDetail';
import Standings from './pages/Standings';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';
import NotFound from './pages/NotFound';
import InstallPrompt from './components/InstallPrompt';
import OfflineIndicator from './components/OfflineIndicator';
import usePWA from './hooks/usePWA';

function AppContent() {
  const { canInstall, installPWA } = usePWA();

  return (
    <>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/sports/:sportId" element={<Sports />} />
            <Route path="/team/:teamId" element={<TeamDetail />} />
            <Route path="/player/:playerId" element={<PlayerDetail />} />
            <Route path="/live" element={<Live />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/search" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>

      {/* PWA Install Prompt */}
      {canInstall && (
        <InstallPrompt
          onInstall={installPWA}
          onDismiss={() => {}}
        />
      )}

      {/* Offline Indicator */}
      <OfflineIndicator />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;