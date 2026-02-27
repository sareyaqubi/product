import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page not-found">
      <h1>404</h1>
      <p>The page you are looking for has been moved or deleted.</p>
      <Link to="/" className="btn-secondary">Return Home</Link>
    </div>
  );
}
