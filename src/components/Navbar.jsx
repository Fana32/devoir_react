import { Link } from "react-router-dom";

function Navbar({ nbFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container justify-content-start gap-3">
        <Link className="navbar-brand" to="/">CINÉ+</Link>
        <Link className="nav-link text-white" to="/films">Films</Link>
        <Link className="nav-link text-white" to="/ajouter">Ajouter</Link>
        <Link className="nav-link text-white" to="/favoris">
          Favoris <span className="badge bg-warning text-dark">{nbFavoris}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
