import { useState, useMemo, useEffect } from 'react';
import {
  Plus, Grid, List, Search, Filter, Tag, Star,
  X, ChevronDown, FolderOpen, SortAsc
} from 'lucide-react';
import NoteCard from '../components/NoteCard.jsx';
import { mockNotes, mockTags, mockFolders } from '../utils/mockData.js';

const NOTE_COLORS = ['blue', 'cyan', 'emerald', 'amber', 'rose', 'violet'];

function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tags, setTags] = useState(note?.tags || []);
  const [folder, setFolder] = useState(note?.folder || 'Personal');
  const [color, setColor] = useState(note?.color || 'blue');
  const [tagInput, setTagInput] = useState('');

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      setTags(t => [...new Set([...t, tagInput.trim()])]);
      setTagInput('');
    }
  };

  const removeTag = (tag) => setTags(ts => ts.filter(t => t !== tag));

//   const handleSave = async (note) => {

//   try {

//     const token =
//       localStorage.getItem("token");

//     // EDIT EXISTING NOTE
//     if (editingNote) {

//       const response = await fetch(
//         `http://localhost:5000/api/notes/${editingNote._id}`,
//         {
//           method: "PUT",

//           headers: {
//             "Content-Type":
//               "application/json",

//             Authorization:
//               `Bearer ${token}`,
//           },

//           body: JSON.stringify({
//             title: note.title,
//             content: note.content,
//           }),
//         }
//       );

//       const updatedNote =
//         await response.json();

//       setNotes(prev =>
//         prev.map(n =>
//           n._id === updatedNote._id
//             ? updatedNote
//             : n
//         )
//       );
//       setModalOpen(false);
//       setEditingNote(null);

//     }

//     // CREATE NEW NOTE
//     else {

//       const response = await fetch(
//         "http://localhost:5000/api/notes",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type":
//               "application/json",

//             Authorization:
//               `Bearer ${token}`,
//           },

//           body: JSON.stringify({
//             title: note.title,
//             content: note.content,
//           }),
//         }
//       );

//       const newNote =
//         await response.json();

//       setNotes(prev => [
//         newNote,
//         ...prev,
//       ]);
//       setModalOpen(false);
//       setEditingNote(null);
//     }

//   } catch (error) {

//     console.log(error);
//   }
// };

const handleSave = () => {
  onSave({
    title,
    content,
    tags,
    folder,
    color,
  });
};

  const colorDots = {
    blue: 'bg-blue-400', cyan: 'bg-cyan-400', emerald: 'bg-emerald-400',
    amber: 'bg-amber-400', rose: 'bg-rose-400', violet: 'bg-violet-400',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl glass-strong rounded-2xl border border-white/10 shadow-2xl animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/8">
          <h2 className="text-lg font-semibold text-white">{note ? 'Edit Note' : 'New Note'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Note title..."
            className="w-full text-xl font-semibold bg-transparent text-white placeholder-slate-600 outline-none border-b border-white/8 pb-2 focus:border-cyan-500/40 transition-colors"
            autoFocus
          />

          {/* Content */}
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Start writing your note..."
            className="w-full h-48 bg-transparent text-sm text-slate-300 placeholder-slate-600 outline-none resize-none leading-relaxed"
          />

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/8">
            {/* Folder */}
            <div className="relative">
              <select
                value={folder}
                onChange={e => setFolder(e.target.value)}
                className="appearance-none pl-7 pr-6 py-1.5 glass border border-white/10 rounded-lg text-xs text-slate-300 bg-transparent outline-none cursor-pointer hover:border-white/20 transition-colors"
              >
                {mockFolders.filter(f => f !== 'All Notes').map(f => <option key={f} value={f} style={{ background: '#1a1a2e' }}>{f}</option>)}
              </select>
              <FolderOpen className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none" />
            </div>

            {/* Color picker */}
            <div className="flex items-center gap-1.5">
              {NOTE_COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-4 h-4 rounded-full ${colorDots[c]} transition-transform ${color === c ? 'ring-2 ring-offset-1 ring-offset-[#1a1a2e] ring-white/50 scale-110' : 'opacity-60 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full glass border border-white/10 text-slate-300">
                  {tag}
                  <button onClick={() => removeTag(tag)} className="text-slate-500 hover:text-white transition-colors">
                    <X className="w-2.5 h-2.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="relative">
              <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={addTag}
                placeholder="Add tags (press Enter)"
                className="w-full pl-7 pr-3 py-1.5 glass border border-white/8 rounded-lg text-xs text-slate-300 placeholder-slate-600 outline-none focus:border-cyan-500/40 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-white/8">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {note ? 'Save Changes' : 'Create Note'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [activeFolder, setActiveFolder] = useState('All Notes');
  const [activeTag, setActiveTag] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [sortBy, setSortBy] = useState('recent');
  useEffect(() => {

  fetchNotes();

}, []);

const fetchNotes = async () => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/notes",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data =
      await response.json();

    setNotes(data);

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);
  }
};

  const filtered = useMemo(() => {
    let result = [...notes];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(n =>
        n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (activeFolder !== 'All Notes') {
      result = result.filter(n => n.folder === activeFolder);
    }

    if (activeTag) {
      result = result.filter(
  n => (n.tags || []).includes(activeTag)
);
    }

    if (showFavorites) {
      result = result.filter(n => n.favorite);
    }

    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    } else if (sortBy === 'alpha') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [notes, search, activeFolder, activeTag, showFavorites, sortBy]);

 const handleSave = async (note) => {
  console.log("SAVE CALLED");
console.log(note);

  try {

    const token =
      localStorage.getItem("token");

    // UPDATE
    if (editingNote) {

      const response = await fetch(
        `http://localhost:5000/api/notes/${editingNote._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            title: note.title,
            content: note.content,
          }),
        }
      );

      const updatedNote =
        await response.json();

      setNotes(prev =>
        prev.map(n =>
          n._id === updatedNote._id
            ? updatedNote
            : n
        )
      );

    }

    // CREATE

    // CREATE
else {

  const response = await fetch(
    "http://localhost:5000/api/notes",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        title: note.title,
        content: note.content,
      }),
    }
  );

  const data = await response.json();

  console.log("Create API Response:", data);

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to create note"
    );
  }

  setNotes(prev => [
    data,
    ...prev,
  ]);
}
    // else {

    //   const response = await fetch(
    //     "http://localhost:5000/api/notes",
    //     {
    //       method: "POST",

    //       headers: {
    //         "Content-Type": "application/json",
    //         Authorization: `Bearer ${token}`,
    //       },

    //       body: JSON.stringify({
    //         title: note.title,
    //         content: note.content,
    //       }),
    //     }
    //   );

    //   const newNote =
    //     await response.json();

    //   setNotes(prev => [
    //     newNote,
    //     ...prev,
    //   ]);
    // }

    setModalOpen(false);
    setEditingNote(null);

  } catch (error) {

    console.log(error);

  }
};
  const handleDelete = async (id) => {

  try {

    const token =
      localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/notes/${id}`,
      {
        method: "DELETE",

        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

    setNotes(
      notes.filter(
        note => note._id !== id
      )
    );

  } catch (error) {

    console.log(error);
  }
};
  const handleEdit = (note) => { setEditingNote(note); setModalOpen(true); };
  // const handleToggleFavorite = (id) => setNotes(ns => ns.map(n => n.id === id ? { ...n, favorite: !n.favorite } : n));
const handleToggleFavorite = async (id) => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/notes/favorite/${id}`,
      {
        method: "PUT",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const updatedNote =
      await response.json();

    setNotes(prev =>
      prev.map(note =>
        note._id === updatedNote._id
          ? updatedNote
          : note
      )
    );

  } catch (error) {

    console.log(error);
  }
};
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My Notes</h2>
          <p className="text-slate-400 text-sm mt-0.5">{filtered.length} of {notes.length} notes</p>
        </div>
        <button
          onClick={() => { setEditingNote(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Note
        </button>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col gap-4">
        {/* Top row: search + view + sort */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-9 pr-4 py-2 glass border border-white/8 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/40 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="appearance-none pl-8 pr-5 py-2 glass border border-white/8 rounded-xl text-sm text-slate-300 bg-transparent outline-none cursor-pointer hover:border-white/15 transition-colors"
            >
              <option value="recent" style={{ background: '#1a1a2e' }}>Recent</option>
              <option value="alpha" style={{ background: '#1a1a2e' }}>A-Z</option>
            </select>
            <SortAsc className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>

          <button
            onClick={() => setShowFavorites(s => !s)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm border transition-colors ${showFavorites ? 'bg-amber-500/20 border-amber-500/30 text-amber-400' : 'glass border-white/8 text-slate-400 hover:text-white'}`}
          >
            <Star className="w-3.5 h-3.5" fill={showFavorites ? 'currentColor' : 'none'} />
            <span className="hidden sm:block">Favorites</span>
          </button>

          {/* View toggle */}
          <div className="flex glass rounded-xl border border-white/8 p-1">
            <button onClick={() => setView('grid')} className={`p-1.5 rounded-lg transition-colors ${view === 'grid' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <Grid className="w-4 h-4" />
            </button>
            <button onClick={() => setView('list')} className={`p-1.5 rounded-lg transition-colors ${view === 'list' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Folders */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {mockFolders.map(folder => (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                activeFolder === folder
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'glass border border-white/8 text-slate-400 hover:text-white hover:border-white/15'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              {folder}
            </button>
          ))}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Tag className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
          {mockTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs transition-colors ${
                activeTag === tag
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'glass border border-white/8 text-slate-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Notes grid/list */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl glass border border-white/8 flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-slate-600" />
          </div>
          <p className="text-slate-400 font-medium">No notes found</p>
          <p className="text-slate-600 text-sm mt-1">Try adjusting your filters or create a new note</p>
        </div>
      ) : (
        <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'flex flex-col gap-3'}>
          {filtered.map((note, i) => (
            <div key={note._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
              <NoteCard
                note={note}
                view={view}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <NoteModal
          note={editingNote}
          onClose={() => { setModalOpen(false); setEditingNote(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
