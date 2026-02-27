import { NavLink } from "react-router-dom";

export default function Navbar() {
  const activeStyle = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <div className="logo">BREW & CO.</div>
      <div className="nav-links">
        <NavLink to="/" className={activeStyle}>Home</NavLink>
        <NavLink to="/products" className={activeStyle}>Products</NavLink>
      </div>
    </nav>
  );
}

