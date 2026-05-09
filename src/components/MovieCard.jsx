import { Link } from 'react-router-dom';

const FALLBACK = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="%231f2330"/><text x="50%" y="50%" fill="%239aa0b0" font-family="sans-serif" font-size="14" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="movie-card-img">
        <img
          src={movie.poster || FALLBACK}
          alt={movie.title}
          onError={(e) => { e.currentTarget.src = FALLBACK; }}
        />
        <span className="movie-card-rating">★ {movie.rating}</span>
      </div>
      <div className="movie-card-body">
        <h3>{movie.title}</h3>
        <p className="movie-card-meta">{movie.year} · {movie.genre}</p>
      </div>
    </Link>
  );
}
