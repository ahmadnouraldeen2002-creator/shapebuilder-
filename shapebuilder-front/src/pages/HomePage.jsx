import { useEffect, useState } from "react";
import { createConstruction, getConstructions, getParties, deleteConstruction } from "../api/api";
import ConstructionCard from "../components/ConstructionCard";

/* Page d'accueil : liste des constructions et historique */
function HomePage() {
  const [constructions, setConstructions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const chargerConstructions = async () => {
    try {
      setLoading(true);
      const data = await getConstructions();
      setConstructions(data);
      setError("");
    } catch (e) {
      setError("Erreur lors du chargement des constructions.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

    /* Charge l'historique des parties depuis la base de données */
    const chargerHistorique = async () => {
      try {
        const data = await getParties();
        setHistory(data);
      } catch (e) {
        console.error(e);
      }
    };

  /* Crée une nouvelle construction vide */
  const creerConstruction = async () => {
    try {
      await createConstruction();
      await chargerConstructions();
    } catch (e) {
      setError("Erreur lors de la création de la construction.");
      console.error(e);
    }
  };
  /* Supprime une construction puis recharge la liste */
  const supprimerConstruction = async (constructionId) => {
    try {
      await deleteConstruction(constructionId);
      await chargerConstructions();
    } catch (e) {
      setError("Erreur lors de la suppression de la construction.");
      console.error(e);
    }
  };

    /* La suppression complète n'est pas encore disponible côté backend */
    const supprimerHistorique = () => {
      alert("La suppression de l'historique complet n'est pas encore disponible.");
    };

  useEffect(() => {
    chargerConstructions();
    chargerHistorique();
  }, []);

  return (
    <div className="container">
      <div className="hero-card">
        <h1>Bienvenue dans ShapeBuilder</h1>
        <p>
          Construisez un modèle avec des formes géométriques, vérifiez votre
          résultat et améliorez votre score.
        </p>
      </div>

      <div className="page-header">
        <h2>Liste des constructions</h2>

        <button className="button" onClick={creerConstruction}>
          Nouvelle construction
        </button>
      </div>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {constructions.map((construction) => (
          <ConstructionCard
            key={construction.id}
            construction={construction}
            onDelete={supprimerConstruction}
          />
        ))}
      </div>

      <div className="card history-card">
        <div className="page-header">
          <h2>Historique des parties</h2>

          <button className="button danger" onClick={supprimerHistorique}>
            Vider l'historique
          </button>
        </div>

        {history.length === 0 ? (
          <p>Aucune partie sauvegardée.</p>
        ) : (
          <div className="history-list">
            {history.map((partie, index) => (
              <div className="history-item" key={index}>
                <p><strong>Date :</strong> {partie.datePartie}</p>
                <p><strong>Modèle :</strong> {partie.modele}</p>
                <p><strong>Niveau :</strong> {partie.niveau}</p>
                <p><strong>Score final :</strong> {partie.scoreFinal} points</p>
                <p><strong>Nombre de formes :</strong> {partie.nombreFormes}</p>
                <p><strong>Construction liée :</strong> #{partie.constructionId}</p>
                <p>
                  <strong>Résultat :</strong>{" "}
                  {partie.gagne ? "Réussite" : "Échec"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;