import { useState, useEffect } from 'react';
import BirthChartForm from './components/BirthChartForm.jsx';
import ChartDisplay from './components/ChartDisplay.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';

export default function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const res = await fetch('/api/chart/history');
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch {
      // History is optional when DB is offline
    }
  }

  async function handleSubmit(formData) {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/chart/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setResult(data);
      fetchHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleHistorySelect(item) {
    setResult({
      name: item.name,
      chart: item.chart,
      recommendations: item.recommendations,
      summary: item.summary,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app">
      <header className="hero">
        <span className="hero-badge">Vedic & Western Astrology</span>
        <h1>Gemstone Recommendation</h1>
        <p>
          Discover gemstones aligned with your birth chart — calculated from your
          date, time, and place of birth.
        </p>
      </header>

      <div className="layout">
        <BirthChartForm onSubmit={handleSubmit} loading={loading} error={error} />
        <ChartDisplay result={result} />
      </div>

      <HistoryPanel history={history} onSelect={handleHistorySelect} />

      <footer className="footer">
        Gemstone recommendations are for informational purposes. Consult a qualified
        astrologer before wearing precious stones.
      </footer>
    </div>
  );
}
