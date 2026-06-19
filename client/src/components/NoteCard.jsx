import { useState } from 'react';
import { Star, MoreHorizontal, Edit2, Trash2, Tag } from 'lucide-react';

const colorMap = {
  blue: 'from-blue-500/20 to-cyan-500/10 border-blue-500/20',
  cyan: 'from-cyan-500/20 to-teal-500/10 border-cyan-500/20',
  emerald: 'from-emerald-500/20 to-green-500/10 border-emerald-500/20',
  amber: 'from-amber-500/20 to-yellow-500/10 border-amber-500/20',
  rose: 'from-rose-500/20 to-pink-500/10 border-rose-500/20',
  violet: 'from-violet-500/20 to-purple-500/10 border-violet-500/20',
};

const dotColorMap = {
  blue: 'bg-blue-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
  violet: 'bg-violet-400',
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function NoteCard({ note, view = 'grid', onEdit, onDelete, onToggleFavorite }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const colorClass = colorMap[note.color] || colorMap.blue;
  const dotColor = dotColorMap[note.color] || dotColorMap.blue;

  return (
    <div className={`
      relative group rounded-2xl border bg-gradient-to-br p-4
      transition-all duration-300 cursor-pointer
      hover:shadow-lg hover:shadow-black/40 hover:-translate-y-0.5
      ${colorClass}
      ${view === 'list' ? 'flex items-start gap-4' : ''}
    `}>
      {/* Color dot */}
      <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${dotColor}`} />

      <div className={view === 'list' ? 'flex-1 min-w-0' : ''}>
        {/* Title */}
        <h3 className="text-sm font-semibold text-white mb-2 pr-6 line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {note.title}
        </h3>

        {/* Content preview */}
        <p className="text-xs text-slate-400 line-clamp-3 mb-3 leading-relaxed">
          {note.content}
        </p>

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {note.tags.slice(0, 2).map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-white/8 text-slate-400">
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
            {note.tags.length > 2 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-slate-400">
                +{note.tags.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">{formatDate(note.updatedAt)}</span>
          <div className="flex items-center gap-1">
            {/* Favorite */}
            <button
              onClick={(e) => { e.stopPropagation(); onToggleFavorite && onToggleFavorite(note._id); }}
              className={`p-1 rounded-lg transition-colors ${note.favorite ? 'text-amber-400' : 'text-slate-600 hover:text-amber-400 opacity-0 group-hover:opacity-100'}`}
            >
              <Star className="w-3.5 h-3.5" fill={note.favorite ? 'currentColor' : 'none'} />
            </button>

            {/* Menu */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setMenuOpen(m => !m); }}
                className="p-1 rounded-lg text-slate-600 hover:text-white hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </button>

              {menuOpen && (
                <div
                  className="absolute right-0 bottom-7 z-10 w-36 glass rounded-xl py-1 shadow-xl"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); setMenuOpen(false); onEdit && onEdit(note); }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit note
                  </button>
                  
                    <button
  onClick={(e) => {
    e.stopPropagation();
    setMenuOpen(false);
    onDelete && onDelete(note._id);
  }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
