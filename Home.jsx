import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page home-container">
      <h1>Artisan Coffee & Goods</h1>
      <p>Quality products for your daily brewing ritual.</p>
      <Link to="/products" className="btn-primary">Explore Catalog</Link>
    </div>
  );
}

