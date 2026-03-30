import { Link } from "react-router-dom";

/* Carte d'affichage d'une construction */
function ConstructionCard({ construction, onDelete }) {
  return (
    <div className="card construction-card">
      <h3>Construction #{construction.id}</h3>

      <p>
        <strong>Nombre de formes :</strong>{" "}
        {construction.formes ? construction.formes.length : 0}
      </p>

      <Link to={`/constructions/${construction.id}`} className="button">
        Voir les détails
      </Link>
      <button
        className="button danger"
        onClick={() => onDelete(construction.id)}
      >
        Supprimer
      </button>
    </div>
  );
}

export default ConstructionCard;