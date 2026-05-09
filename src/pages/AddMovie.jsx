import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

const GENRES = ['Action', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Animation'];

export default function AddMovie() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    year: '',
    genre: 'Action',
    rating: '',
    poster: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const e = {};
    if (form.title.trim().length < 1) e.title = 'Title is required.';
    const y = Number(form.year);
    if (!Number.isInteger(y) || y < 1888 || y > 2100) e.year = 'Year must be between 1888 and 2100.';
    const r = Number(form.rating);
    if (Number.isNaN(r) || r < 0 || r > 10) e.rating = 'Rating must be 0–10.';
    if (form.description.trim().length < 10) e.description = 'Description must be at least 10 characters.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    try {
      const payload = {
        title: form.title.trim(),
        year: Number(form.year),
        genre: form.genre,
        rating: Number(form.rating),
        poster: form.poster.trim(),
        description: form.description.trim(),
        ownerId: user.id,
      };
      const created = await api.post('/movies', payload);
      navigate(`/movies/${created.id}`);
    } catch (err) {
      setServerError(err.message || 'Failed to add movie.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-page form-page-wide">
      <h1>Add a movie</h1>
      <form className="form-card" onSubmit={handleSubmit} noValidate>
        {serverError && <div className="alert alert-error">{serverError}</div>}

        <label className="field">
          <span>Title</span>
          <input type="text" name="title" value={form.title} onChange={handleChange} />
          {errors.title && <small className="field-error">{errors.title}</small>}
        </label>

        <div className="field-row">
          <label className="field">
            <span>Year</span>
            <input type="number" name="year" value={form.year} onChange={handleChange} placeholder="e.g. 2010" />
            {errors.year && <small className="field-error">{errors.year}</small>}
          </label>

          <label className="field">
            <span>Genre</span>
            <select name="genre" value={form.genre} onChange={handleChange}>
              {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </label>

          <label className="field">
            <span>Rating (0–10)</span>
            <input type="number" step="0.1" name="rating" value={form.rating} onChange={handleChange} placeholder="e.g. 8.5" />
            {errors.rating && <small className="field-error">{errors.rating}</small>}
          </label>
        </div>

        <label className="field">
          <span>Poster URL</span>
          <input type="url" name="poster" value={form.poster} onChange={handleChange} placeholder="https://…" />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea name="description" rows="4" value={form.description} onChange={handleChange} />
          {errors.description && <small className="field-error">{errors.description}</small>}
        </label>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving…' : 'Add movie'}
          </button>
        </div>
      </form>
    </section>
  );
}
