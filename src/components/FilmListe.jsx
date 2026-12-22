import FilmCard from "./FilmCard.jsx";

function FilmListe({ films, basculerFavori, supprimerFilm }) {
  if (films.length === 0) {
    return <p>Aucun film à afficher.</p>;
  }

  return (
    <div className="row g-3">
      {films.map((film) => (
        <div className="col-12 col-sm-6 col-lg-3" key={film.id}>
          <FilmCard film={film} basculerFavori={basculerFavori} supprimerFilm={supprimerFilm} />
        </div>
      ))}
    </div>
  );
}

export default FilmListe;
