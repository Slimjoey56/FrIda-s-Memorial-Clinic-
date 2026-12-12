import { Link } from 'react-router-dom';

/** Fallback page for any URL that doesn't match a route. */
export default function NotFound() {
  return (
    <main className="page container text-center">
      <h1 className="section-title">Page not found</h1>
      <p className="text-secondary">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary mt-3">Back to home</Link>
    </main>
  );
}
