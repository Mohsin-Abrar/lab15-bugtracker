import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <h1>404 – Page not found</h1>
      <p><Link to="/">Go to the dashboard</Link></p>
    </section>
  );
}
