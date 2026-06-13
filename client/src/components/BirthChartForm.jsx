import { useState } from 'react';

export default function BirthChartForm({ onSubmit, loading, error }) {
  const [form, setForm] = useState({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="card">
      <h2 className="card-title">✦ Birth Details</h2>

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="dateOfBirth">Date of Birth</label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            required
            value={form.dateOfBirth}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeOfBirth">Time of Birth</label>
          <input
            id="timeOfBirth"
            name="timeOfBirth"
            type="time"
            required
            value={form.timeOfBirth}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="placeOfBirth">Place of Birth</label>
          <input
            id="placeOfBirth"
            name="placeOfBirth"
            type="text"
            required
            placeholder="City, Country (e.g. Mumbai, India)"
            value={form.placeOfBirth}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner" />
              Reading the stars...
            </>
          ) : (
            'Generate My Chart'
          )}
        </button>
      </form>
    </div>
  );
}
