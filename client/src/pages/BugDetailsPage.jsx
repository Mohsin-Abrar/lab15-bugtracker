import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useBug } from '../hooks/useBug';
import { statusLabel } from '../constants';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import BugNotFound from '../components/BugNotFound';
import SeverityBadge from '../components/SeverityBadge';

export default function BugDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: bug, error, reload } = useBug(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  if (error?.status === 404) return <BugNotFound />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  if (!bug) return <Loading />;

  async function remove() {
    if (!window.confirm(`Delete "${bug.title}"?`)) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await bugsApi.remove(bug.id);
      navigate('/bugs');
    } catch (err) {
      setDeleteError(err);
      setDeleting(false);
    }
  }

  return (
    <article>
      <Link to="/bugs">← All bugs</Link>
      <h1>{bug.title}</h1>
      <dl className="card details">
        <dt>Severity</dt><dd><SeverityBadge severity={bug.severity} /></dd>
        <dt>Status</dt><dd>{statusLabel(bug.status)}</dd>
        <dt>Assignee</dt><dd>{bug.assignee || 'Unassigned'}</dd>
        <dt>Sprint</dt><dd>{bug.sprint}</dd>
        <dt>Created</dt><dd>{new Date(bug.createdAt).toLocaleString()}</dd>
        <dt>Description</dt><dd>{bug.description || 'No description'}</dd>
      </dl>
      {deleteError && <ErrorBox error={deleteError} />}
      <div className="actions">
        <Link className="btn" to={`/bugs/${bug.id}/edit`}>Edit</Link>
        <button type="button" className="btn danger" onClick={remove} disabled={deleting}>
          Delete
        </button>
      </div>
    </article>
  );
}
