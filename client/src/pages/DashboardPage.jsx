import { useState, useEffect } from 'react';
import { FileText, Sparkles, MessageSquare, TrendingUp, Clock, ArrowRight, Plus, Star } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import NoteCard from '../components/NoteCard.jsx';
import { mockStats, mockRecentActivity, mockNotes } from '../utils/mockData.js';

function ActivityIcon({ type }) {
  const configs = {
    note: { icon: FileText, bg: 'bg-cyan-500/15', color: 'text-cyan-400' },
    summary: { icon: Sparkles, bg: 'bg-blue-500/15', color: 'text-blue-400' },
    chat: { icon: MessageSquare, bg: 'bg-emerald-500/15', color: 'text-emerald-400' },
  };
  const config = configs[type] || configs.note;
  const Icon = config.icon;
  return (
    <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}>
      <Icon className={`w-4 h-4 ${config.color}`} />
    </div>
  );
}

export default function DashboardPage({ onNavigate }) {
  const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);

  // const [notes, setNotes] = useState(mockNotes.slice(0, 4));
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalNotes, setTotalNotes] = useState(0);
  useEffect(() => {
  fetchNotes();
}, []);

const fetchNotes = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/notes",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    // show only latest 4 notes

setTotalNotes(data.length);
setNotes(data.slice(0, 4));
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
  const toggleFavorite = (id) => {
    setNotes(ns => ns.map(n => n.id === id ? { ...n, favorite: !n.favorite } : n));
  };

  const stats = [
    {   title: 'Total Notes', value: totalNotes, subtitle: 'Across all folders', icon: FileText, gradient: 'from-cyan-500 to-blue-600', trend: 12 },
    { title: 'Summaries Generated', value: mockStats.summariesGenerated, subtitle: 'This month', icon: Sparkles, gradient: 'from-blue-500 to-blue-700', trend: 8 },
    { title: 'AI Chats Used', value: mockStats.aiChatsUsed, subtitle: 'Conversations', icon: MessageSquare, gradient: 'from-emerald-500 to-teal-600', trend: 24 },
    { title: 'Recent Activity', value: mockStats.recentActivity, subtitle: 'Last 7 days', icon: TrendingUp, gradient: 'from-amber-500 to-orange-600', trend: 5 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Good morning, {user?.name}</h2>
          <p className="text-slate-400 mt-1">Here's what's happening with your notes today.</p>
        </div>
        <button
          onClick={() => onNavigate('notes')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5 group self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Note
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Notes */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Notes</h3>
            <button
              onClick={() => onNavigate('notes')}
              className="flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors group"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {notes.map((note, i) => (
              <div key={note._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <NoteCard note={note} onToggleFavorite={toggleFavorite} />
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-slate-500" />
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            </div>
            <div className="glass rounded-2xl border border-white/5 divide-y divide-white/5">
              {mockRecentActivity.map((activity, i) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-white/3 transition-colors first:rounded-t-2xl last:rounded-b-2xl">
                  <ActivityIcon type={activity.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400">{activity.action}</p>
                    <p className="text-sm font-medium text-white truncate">{activity.title}</p>
                  </div>
                  <span className="text-xs text-slate-600 flex-shrink-0">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Summarize a note', icon: Sparkles, page: 'summarizer', gradient: 'from-blue-500/20 to-blue-700/10', border: 'border-blue-500/20', hover: 'hover:border-blue-500/40' },
                { label: 'Start AI chat', icon: MessageSquare, page: 'chat', gradient: 'from-emerald-500/20 to-teal-600/10', border: 'border-emerald-500/20', hover: 'hover:border-emerald-500/40' },
                { label: 'View favorites', icon: Star, page: 'favorites', gradient: 'from-amber-500/20 to-orange-600/10', border: 'border-amber-500/20', hover: 'hover:border-amber-500/40' },
              ].map(action => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => onNavigate(action.page)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r ${action.gradient} border ${action.border} ${action.hover} text-sm text-slate-300 hover:text-white transition-all hover:-translate-y-0.5 group`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {action.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Usage */}
          <div className="glass rounded-2xl border border-white/5 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">AI Credits</span>
              <span className="text-xs text-cyan-400">Pro Plan</span>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Summaries</span>
                  <span>23 / 200</span>
                </div>
                <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
                  <div className="h-full w-[11.5%] bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>AI Chats</span>
                  <span>156 / 500</span>
                </div>
                <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
                  <div className="h-full w-[31.2%] bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
