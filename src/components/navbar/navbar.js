import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">AC Digital Agency</h2>
      <div className="nav-links">
        <Link to="/">Accueil</Link>
        <Link to="/qui-sommes-nous">Qui sommes-nous</Link>
        <Link to="/a-propos">À propos</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;