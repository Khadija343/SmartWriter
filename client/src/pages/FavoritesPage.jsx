import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import NoteCard from '../components/NoteCard.jsx';
import { mockNotes } from '../utils/mockData.js';

export default function FavoritesPage() {
  const [notes, setNotes] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
  fetchFavorites();
}, []);
const fetchFavorites = async () => {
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

    setNotes(
      data.filter(note => note.favorite)
    );

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);
  }
};
  const toggleFavorite = (id) => {
    setNotes(ns => ns.filter(n => n._id !== id));
  };

  const handleDelete = (id) => setNotes(ns => ns.filter(n => n._id !== id));
  if (loading) {
  return (
    <div className="text-white">
      Loading favorites...
    </div>
  );
}

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Favorites</h2>
        <p className="text-slate-400 text-sm mt-0.5">{notes.length} starred note{notes.length !== 1 ? 's' : ''}</p>
      </div>

      {notes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-2xl glass border border-white/8 flex items-center justify-center mb-4">
            <Star className="w-7 h-7 text-slate-600" />
          </div>
          <p className="text-slate-400 font-medium">No favorite notes yet</p>
          <p className="text-slate-600 text-sm mt-1">Star your important notes to find them quickly here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {notes.map((note, i) => (
            <div key={note._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
              <NoteCard
                note={note}
                onToggleFavorite={toggleFavorite}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
