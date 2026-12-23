import { useNavigate } from 'react-router-dom';
import { bugsApi } from '../services/api';
import BugForm from '../components/BugForm';

export default function NewBugPage() {
  const navigate = useNavigate();

  async function create(values) {
    const bug = await bugsApi.create(values);
    navigate(`/bugs/${bug.id}`);
  }

  return (
    <section>
      <h1>Report a bug</h1>
      <BugForm submitLabel="Report bug" onSubmit={create} />
    </section>
  );
}
