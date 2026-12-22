function FilmCard({ film, basculerFavori, supprimerFilm }) {
  return (
    <div className="card h-100">
      <img src={film.image} className="card-img-top" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="card-text">
          Réalisateur : {film.realisateur}<br />
          Année : {film.annee}<br />
          Genre : {film.genre}<br />
          Note : {film.note}/10
        </p>
      </div>
      <div className="card-footer d-flex flex-wrap gap-2">
        <button className="btn btn-warning btn-sm" onClick={() => basculerFavori(film.id)}>
          {film.favori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => supprimerFilm(film.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default FilmCard;
