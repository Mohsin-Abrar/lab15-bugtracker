import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useBug } from '../hooks/useBug';
import BugForm from '../components/BugForm';
import BugNotFound from '../components/BugNotFound';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';

export default function EditBugPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: bug, error, reload } = useBug(id);

  if (error?.status === 404) return <BugNotFound />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  if (!bug) return <Loading />;

  async function save(values) {
    await bugsApi.update(id, values);
    navigate(`/bugs/${id}`);
  }

  return (
    <section>
      <Link to={`/bugs/${id}`}>← Back to bug</Link>
      <h1>Edit bug</h1>
      <BugForm key={id} initial={bug} submitLabel="Save changes" onSubmit={save} />
    </section>
  );
}
