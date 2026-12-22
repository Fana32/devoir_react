import FilmListe from "../components/FilmListe.jsx";

function Favoris({ films, Favori, supprimerFilm }) {
  const favoris = films.filter((film) => film.favori);

  return (
   <div></div>
  );
}

export default Favoris;
