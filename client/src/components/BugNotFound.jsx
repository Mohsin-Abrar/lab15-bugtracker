import { Link } from 'react-router-dom';

export default function BugNotFound() {
  return (
    <section>
      <h1>Bug not found</h1>
      <p><Link to="/bugs">Back to all bugs</Link></p>
    </section>
  );
}
