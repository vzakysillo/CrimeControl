import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPendingSubmissions } from '../api/client';

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleString('en-US');
}

export default function PendingList() {
  const { token } = useAuth();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    getPendingSubmissions(token)
      .then(setList)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [token]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <h1>Submissions for moderation</h1>
      <p style={{ color: '#6b7280', marginBottom: '1rem' }}>List of submissions with status «pending». Approve or reject.</p>
      {list.length === 0 ? (
        <div className="card">No submissions to review.</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {list.map((item) => (
            <li key={item._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <strong>{item.title}</strong>
                  <span className="status-badge status-pending" style={{ marginLeft: '0.5rem' }}>pending</span>
                  <p style={{ margin: '0.25rem 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                    {formatDate(item.date)} · {item.userId?.name || '—'}
                  </p>
                </div>
                <Link to={`/moderator/submissions/${item._id}`} className="btn btn-primary">View</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
