import { Link } from "react-router-dom";

/* Carte simple pour afficher une construction */
function ConstructionCard({ construction }) {
  return (
    <div className="card">
      <h3>Construction #{construction.id}</h3>
      <p>Nombre de formes : {construction.formes ? construction.formes.length : 0}</p>

      <Link to={`/constructions/${construction.id}`} className="button">
        Voir détails
      </Link>
    </div>
  );
}

export default ConstructionCard;