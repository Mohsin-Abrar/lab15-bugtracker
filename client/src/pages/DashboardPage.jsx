import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { STATUSES } from '../constants';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';

export default function DashboardPage() {
  const loader = useCallback((signal) => bugsApi.list({}, signal), []);
  const { data: bugs, error, reload } = useFetch(loader);

  return (
    <section>
      <h1>Dashboard</h1>
      {error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : !bugs ? (
        <Loading />
      ) : bugs.length === 0 ? (
        <p>No bugs yet. <Link to="/bugs/new">Report the first one</Link>.</p>
      ) : (
        <div className="grid">
          {STATUSES.map(({ key, label }) => (
            <Link key={key} to={`/bugs?status=${key}`} className="card stat">
              <span className="count">{bugs.filter((b) => b.status === key).length}</span>
              {label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
