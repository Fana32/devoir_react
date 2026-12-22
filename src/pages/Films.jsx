import { useState } from "react";
import FilmListe from "../components/FilmListe.jsx";

export default  function Films({ films, Favori, supprimerFilm }) {
  const [recherche, setRecherche] = useState("");

  const resultats = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <>
      <h2>Liste des films</h2>
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Rechercher un film..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
      <FilmListe films={resultats} basculerFavori={Favori} supprimerFilm={supprimerFilm} />
    </>
  );
}


