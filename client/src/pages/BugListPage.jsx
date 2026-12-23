import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { SEVERITIES, STATUSES, statusLabel } from '../constants';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';

export default function BugListPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const severity = params.get('severity') ?? '';
  const q = params.get('q') ?? '';

  const loader = useCallback(
    (signal) => bugsApi.list({ status, severity, q }, signal),
    [status, severity, q],
  );
  const { data: bugs, error, reload } = useFetch(loader);

  function setFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return (
    <section>
      <h1>Bugs</h1>
      <div className="filters">
        <label>
          Search title
          <input type="search" value={q} onChange={(e) => setFilter('q', e.target.value)} />
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setFilter('status', e.target.value)}>
            <option value="">All</option>
            {STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </label>
        <label>
          Severity
          <select value={severity} onChange={(e) => setFilter('severity', e.target.value)}>
            <option value="">All</option>
            {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      </div>

      {error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : !bugs ? (
        <Loading />
      ) : bugs.length === 0 ? (
        <p>No bugs match these filters.</p>
      ) : (
        <ul className="list">
          {bugs.map((bug) => (
            <li key={bug.id} className="card row">
              <Link to={`/bugs/${bug.id}`}>{bug.title}</Link>
              <span className="meta">
                <SeverityBadge severity={bug.severity} />
                {statusLabel(bug.status)} · Sprint {bug.sprint}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
