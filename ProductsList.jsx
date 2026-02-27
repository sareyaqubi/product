import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductsList() {
  return (
    <div className="products-grid">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <small>{p.category}</small>
          <h3>{p.name}</h3>
          <p>${p.price.toFixed(2)}</p>
          <Link to={`/products/${p.id}`} className="btn-secondary">View Details</Link>
        </div>
      ))}
    </div>
  );
}

