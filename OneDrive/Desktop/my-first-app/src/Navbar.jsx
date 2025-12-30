import { Link } from 'react-router-dom'; 
import './Navbar.css';

function Navbar() {
  return (
    <nav className="nav-bar">
      <Link to="/" className="nav-logo">My Portfolio</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users API</Link> {/* New Link */}
        <Link to="/contact">Contact</Link> {/* New Link */}
      </div>
    </nav>
  );
}

export default Navbar;