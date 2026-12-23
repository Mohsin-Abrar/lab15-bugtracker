import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { STATUSES } from '../constants';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';

export default function BoardPage() {
  const [params, setParams] = useSearchParams();
  const sprint = Number(params.get('sprint')) || 1;

  const loader = useCallback((signal) => bugsApi.list({}, signal), []);
  const { data: bugs, error, loading, reload } = useFetch(loader);
  const [movingId, setMovingId] = useState(null);
  const [moveError, setMoveError] = useState(null);

  async function move(bug, status) {
    setMovingId(bug.id);
    setMoveError(null);
    try {
      await bugsApi.patch(bug.id, { status });
      reload();
    } catch (err) {
      setMoveError(err);
    } finally {
      setMovingId(null);
    }
  }

  // Offer sprints that have bugs, plus sprint 1 and the selected one
  const sprints = [...new Set([1, sprint, ...(bugs ?? []).map((b) => b.sprint)])].sort((a, b) => a - b);
  const inSprint = (bugs ?? []).filter((b) => b.sprint === sprint);

  return (
    <section>
      <h1>Sprint board</h1>
      <div className="filters">
        <label>
          Sprint
          <select value={sprint} onChange={(e) => setParams({ sprint: e.target.value })}>
            {sprints.map((n) => <option key={n} value={n}>Sprint {n}</option>)}
          </select>
        </label>
      </div>

      {moveError && <ErrorBox error={moveError} />}

      {error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : !bugs ? (
        <Loading />
      ) : inSprint.length === 0 ? (
        <p>No bugs in this sprint.</p>
      ) : (
        <div className="grid">
          {STATUSES.map(({ key, label }, column) => {
            const cards = inSprint.filter((b) => b.status === key);
            return (
              <section key={key} className="column" aria-label={label}>
                <h2>{label} ({cards.length})</h2>
                {cards.map((bug) => (
                  <article key={bug.id} className="card">
                    <Link to={`/bugs/${bug.id}`}>{bug.title}</Link>
                    <p className="meta">
                      <SeverityBadge severity={bug.severity} />
                      {bug.assignee || 'Unassigned'}
                    </p>
                    <div className="actions">
                      {[STATUSES[column - 1], STATUSES[column + 1]].filter(Boolean).map((target) => (
                        <button
                          key={target.key}
                          type="button"
                          className="btn"
                          disabled={movingId !== null || loading}
                          onClick={() => move(bug, target.key)}
                        >
                          Move to {target.label}
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
                {cards.length === 0 && <p className="muted">Nothing here</p>}
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
}
