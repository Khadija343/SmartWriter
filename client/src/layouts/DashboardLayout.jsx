import { useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import Navbar from '../components/Navbar.jsx';

const pageTitles = {
  dashboard: 'Dashboard',
  notes: 'My Notes',
  summarizer: 'AI Summarizer',
  chat: 'AI Chat Assistant',
  favorites: 'Favorites',
  settings: 'Settings',
};

export default function DashboardLayout({ children, currentPage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <Navbar
        title={pageTitles[currentPage] || 'Dashboard'}
        onMobileMenuOpen={() => setMobileOpen(true)}
        collapsed={collapsed}
      />
      <main className={`
        pt-16 min-h-screen transition-all duration-300
        ${collapsed ? 'lg:pl-16' : 'lg:pl-64'}
      `}>
        <div className="p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
