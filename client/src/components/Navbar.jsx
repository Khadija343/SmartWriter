import { useState } from 'react';
import { Search, Bell, Menu, Moon, Sun, ChevronDown } from 'lucide-react';

export default function Navbar({ title, onMobileMenuOpen, collapsed }) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifications, setNotifications] = useState(3);

  return (
    <header className={`
      fixed top-0 right-0 h-16 z-30
      flex items-center justify-between px-4 md:px-6
      bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5
      transition-all duration-300
      ${collapsed ? 'left-0 lg:left-16' : 'left-0 lg:left-64'}
    `}>
      {/* Left: Mobile menu + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMobileMenuOpen}
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-white hidden sm:block">{title}</h1>
      </div>

      {/* Center: Search */}
      <div className={`
        flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200
        ${searchFocused
          ? 'bg-white/8 border-cyan-500/40 shadow-lg shadow-cyan-500/10'
          : 'bg-white/4 border-white/8 hover:border-white/15'
        }
        w-48 md:w-72 lg:w-96
      `}>
        <Search className={`w-4 h-4 flex-shrink-0 transition-colors ${searchFocused ? 'text-cyan-400' : 'text-slate-500'}`} />
        <input
          type="text"
          placeholder="Search notes..."
          className="bg-transparent text-sm text-white placeholder-slate-500 outline-none flex-1 min-w-0"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <kbd className="hidden md:block text-xs text-slate-600 bg-white/5 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5" />
          {notifications > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full ring-2 ring-[#0a0a0f]" />
          )}
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/5 transition-colors group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
            AJ
          </div>
          <span className="hidden md:block text-sm text-slate-300 group-hover:text-white transition-colors">Alex</span>
          <ChevronDown className="hidden md:block w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>
    </header>
  );
}
