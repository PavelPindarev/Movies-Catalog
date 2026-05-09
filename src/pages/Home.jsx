import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <h1>Welcome to MovieVault</h1>
      <p className="hero-sub">
        A community-driven catalog of films. Browse, share and discover your next favorite movie.
      </p>
      <div className="hero-actions">
        <Link to="/movies" className="btn btn-primary btn-lg">Browse Movies</Link>
        {!user && (
          <Link to="/register" className="btn btn-ghost btn-lg">Create an account</Link>
        )}
      </div>
    </section>
  );
}
