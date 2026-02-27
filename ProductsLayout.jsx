import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <div className="page">
      <header className="products-header">
        <h2>Our Products</h2>
        <div className="filter-placeholder">
          <span>Filter: All Categories</span> | <span>Sort: Featured</span>
        </div>
      </header>
      {}
      <Outlet />
    </div>
  );
}

