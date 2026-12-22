import { useState } from "react";
import Champ from "../components/champ.jsx";

const formulaireVide = { titre: "", realisateur: "", annee: "", genre: "", note: "", image: "" };

function AjouterFilm({ ajouterFilm }) {
  const [formulaire, setFormulaire] = useState(formulaireVide);
  const [message, setMessage] = useState("");

  function modifierChamp(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
    setMessage("");
  }

  function validerFormulaire(e) {
    e.preventDefault();
    ajouterFilm({
      ...formulaire,
      annee: Number(formulaire.annee),
      note: Number(formulaire.note),
    });
    setMessage(`Le film « ${formulaire.titre} » a été ajouté.`);
    setFormulaire(formulaireVide);
  }

  return (
    <section className="col-md-6">
      <h1 className="mb-4 fw-bold">Ajouter un film</h1>
      <form onSubmit={validerFormulaire} className="d-flex flex-column gap-3">
        <Champ label="Titre" name="titre" value={formulaire.titre} onChange={modifierChamp} required />
        <Champ label="Réalisateur" name="realisateur" value={formulaire.realisateur} onChange={modifierChamp} required />
        <Champ label="Année" name="annee" type="number" min="1888" max="2100" value={formulaire.annee} onChange={modifierChamp} required />
        <Champ label="Genre" name="genre" value={formulaire.genre} onChange={modifierChamp} required />
        <Champ label="Note (sur 10)" name="note" type="number" min="0" max="10" step="0.5" value={formulaire.note} onChange={modifierChamp} required />
        <Champ label="Image (URL)" name="image" type="url" value={formulaire.image} onChange={modifierChamp} required />
        <button type="submit" className="btn btn-dark align-self-start">Ajouter</button>
      </form>
      {message && <p role="status" className="mt-3 text-success">{message}</p>}
    </section>
  );
}

export default AjouterFilm;
