import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="error-container">
        <h3>Product not found</h3>
        <p>Sorry, the product you're looking for doesn't exist.</p>
        <Link to="/products" className="btn-secondary">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <div className="details-card">
        <button onClick={() => navigate(-1)} className="back-link">← Back</button>
        <span className="category-tag">{product.category}</span>
        <h2>{product.name}</h2>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="description">{product.description}</p>
        <button className="btn-primary">Add to Cart</button>
      </div>
    </div>
  );
}

