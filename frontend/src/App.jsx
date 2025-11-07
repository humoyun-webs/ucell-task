import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || '';

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch(`${API_BASE}/api/report`)
      .then(r => r.json())
      .then(setData)
      .catch(e => setError(String(e)));
  }, []);

  if (error) return <div style={{ padding: 24 }}>Error: {error}</div>;
  if (!data) return <div style={{ padding: 24 }}>Loading report...</div>;

  return (
    <div style={{ padding: 24, fontFamily: 'ui-sans-serif, system-ui' }}>
      <h1>Uzbekistan Subscribers Report</h1>
      <h2>By Region</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Region</th>
            <th>Total Subscribers</th>
          </tr>
        </thead>
        <tbody>
          {data.byRegion.map((r) => (
            <tr key={r.region}>
              <td>{r.region}</td>
              <td>{Number(r.total_subscribers).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: 24 }}>Total Uzbekistan</h2>
      <div style={{ fontSize: 20, fontWeight: 600 }}>
        {Number(data.totalUzbekistan).toLocaleString()}
      </div>
    </div>
  );
}
