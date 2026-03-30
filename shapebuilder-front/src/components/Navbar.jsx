import { Link } from "react-router-dom";

/* Barre de navigation principale de l'application */
function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          ShapeBuilder
        </Link>

        <p className="navbar-subtitle">
          Jeu éducatif de construction avec des formes
        </p>
      </div>
    </nav>
  );
}

export default Navbar;