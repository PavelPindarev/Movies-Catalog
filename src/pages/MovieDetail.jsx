import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

const FALLBACK = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="%231f2330"/><text x="50%" y="50%" fill="%239aa0b0" font-family="sans-serif" font-size="14" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: movie, loading, error } = useFetch(`/movies/${id}`);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  if (loading) return <div className="state">Loading…</div>;
  if (error) return <div className="state state-error">Movie not found.</div>;
  if (!movie) return null;

  const isOwner = user && user.id === movie.ownerId;

  const handleDelete = async () => {
    if (!confirm(`Delete "${movie.title}"?`)) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await api.delete(`/movies/${movie.id}`);
      navigate('/movies', { replace: true });
    } catch (err) {
      setDeleteError(err.message || 'Failed to delete.');
      setDeleting(false);
    }
  };

  return (
    <article className="movie-detail">
      <Link to="/movies" className="back-link">← Back to movies</Link>

      <div className="movie-detail-grid">
        <img
          className="movie-detail-poster"
          src={movie.poster || FALLBACK}
          alt={movie.title}
          onError={(e) => { e.currentTarget.src = FALLBACK; }}
        />
        <div>
          <h1>{movie.title}</h1>
          <p className="movie-detail-meta">
            <span>{movie.year}</span> · <span>{movie.genre}</span> · <span>★ {movie.rating}</span>
          </p>
          <p className="movie-detail-desc">{movie.description}</p>

          {isOwner && (
            <div className="movie-detail-actions">
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Delete movie'}
              </button>
            </div>
          )}
          {deleteError && <div className="alert alert-error">{deleteError}</div>}
        </div>
      </div>
    </article>
  );
}
