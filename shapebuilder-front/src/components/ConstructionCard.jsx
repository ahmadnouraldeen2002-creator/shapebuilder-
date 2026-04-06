import { Link } from "react-router-dom";

/* Carte d'affichage d'une construction */
function ConstructionCard({ construction, onDelete }) {
  const nomConstruction = construction.nom || `Construction #${construction.id}`;

  return (
    <div className="card construction-card">
      <h3>{nomConstruction}</h3>
      <p><strong>ID :</strong> #{construction.id}</p>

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
