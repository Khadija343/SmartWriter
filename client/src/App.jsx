import { useState } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import SummarizerPage from './pages/SummarizerPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';

const appPages = ['dashboard', 'notes', 'summarizer', 'chat', 'favorites', 'settings'];

export default function App() {
  const [page, setPage] = useState('landing');

  const navigate = (dest) => setPage(dest);
  const isDashboard = appPages.includes(page);

  const renderPage = () => {
    switch (page) {
      case 'landing': return <LandingPage onNavigate={navigate} />;
      case 'login': return <LoginPage onNavigate={navigate} />;
      case 'signup': return <SignupPage onNavigate={navigate} />;
      case 'dashboard': return <DashboardPage onNavigate={navigate} />;
      case 'notes': return <NotesPage />;
      case 'summarizer': return <SummarizerPage />;
      case 'chat': return <ChatPage />;
      case 'favorites': return <FavoritesPage />;
      case 'settings': return <SettingsPage />;
      default: return <LandingPage onNavigate={navigate} />;
    }
  };

  if (isDashboard) {
    return (
      <DashboardLayout currentPage={page} onNavigate={navigate}>
        {renderPage()}
      </DashboardLayout>
    );
  }

  return renderPage();
}
