import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMySubmissions } from '../api/client';

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MySubmissionsPage() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    getMySubmissions(token)
      .then(setList)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token, user, navigate]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <h1>My submissions</h1>
      <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
        All your submissions regardless of status.
      </p>
      {list.length === 0 ? (
        <div className="card">You have no submissions yet.</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {list.map((item) => (
            <li key={item._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <strong>{item.title}</strong>
                  <span className={`status-badge status-${item.status}`} style={{ marginLeft: '0.5rem' }}>
                    {item.status}
                  </span>
                  {item.category && (
                    <span className="status-badge status-approved" style={{ marginLeft: '0.5rem' }}>
                      {item.category}
                    </span>
                  )}
                  <p style={{ margin: '0.25rem 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                    {formatDate(item.date)}
                  </p>
                </div>
              </div>
              {item.description && (
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: '#374151', whiteSpace: 'pre-wrap' }}>
                  {item.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}