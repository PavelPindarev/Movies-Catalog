import { useMemo, useState } from 'react';
import useFetch from '../hooks/useFetch';
import MovieCard from '../components/MovieCard';

export default function Movies() {
  const { data: movies, loading, error } = useFetch('/movies');
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');

  const genres = useMemo(() => {
    if (!movies) return [];
    return Array.from(new Set(movies.map((m) => m.genre))).sort();
  }, [movies]);

  const filtered = useMemo(() => {
    if (!movies) return [];
    return movies.filter((m) => {
      const matchesQ = m.title.toLowerCase().includes(query.toLowerCase());
      const matchesG = genre === 'all' || m.genre === genre;
      return matchesQ && matchesG;
    });
  }, [movies, query, genre]);

  if (loading) return <div className="state">Loading movies…</div>;
  if (error) return <div className="state state-error">Failed to load: {error.message}</div>;

  return (
    <section>
      <header className="page-head">
        <h1>Movies</h1>
        <p className="text-dim">{filtered.length} of {movies.length} shown</p>
      </header>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)} className="input">
          <option value="all">All genres</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="state">No movies match your filters.</div>
      ) : (
        <div className="movie-grid">
          {filtered.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}
    </section>
  );
}
