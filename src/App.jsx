import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import donnees from "./data/films.js";
import Navbar from "./components/Navbar.jsx";
import Accueil from "./pages/Accueil.jsx";
import Films from "./pages/Films.jsx";
import AjouterFilm from "./pages/AjouterFilm.jsx";
import Favoris from "./pages/Favoris.jsx";

function App() {
  const [films, setFilms] = useState(donnees);

  function ajouterFilm(nouveau) {
    setFilms([...films, { ...nouveau, id: Date.now(), favori: false }]);
  }

  function basculerFavori(id) {
    setFilms(films.map((f) => (f.id === id ? { ...f, favori: !f.favori } : f)));
  }

  function supprimerFilm(id) {
    const i = films.findIndex((f) => f.id === id);
    setFilms([...films.slice(0, i), ...films.slice(i + 1)]);
  }

  const nbFavoris = films.filter((f) => f.favori).length;

  return (
    <>
      <Navbar nbFavoris={nbFavoris} />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil films={films} />} />
          <Route path="/films" element={<Films films={films} basculerFavori={basculerFavori} supprimerFilm={supprimerFilm} />} />
          <Route path="/ajouter" element={<AjouterFilm ajouterFilm={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={films} basculerFavori={basculerFavori} supprimerFilm={supprimerFilm} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
