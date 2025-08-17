import { Link } from "react-router-dom";
import '../App.css'

function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/shop" className="nav-link">Shop</Link>
        <Link to="/cart" className="nav-link">Cart</Link>
      </div>
    </div>
  );
}

export default Navbar;
