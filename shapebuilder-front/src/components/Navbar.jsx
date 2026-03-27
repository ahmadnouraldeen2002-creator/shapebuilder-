import { Link } from "react-router-dom";

/* Barre de navigation principale */
function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          ShapeBuilder
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;