import { useEffect, useState } from "react";
import { createConstruction, getConstructions } from "../api/api";
import ConstructionCard from "../components/ConstructionCard";

/* Page d'accueil : liste des constructions */
function HomePage() {
  const [constructions, setConstructions] = useState([]);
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
      console.error("Erreur GET constructions :", e);
    } finally {
      setLoading(false);
    }
  };

  const creerConstruction = async () => {
    try {
      await createConstruction();
      await chargerConstructions();
    } catch (e) {
      setError("Erreur lors de la création de la construction.");
      console.error("Erreur POST construction :", e);
    }
  };

  useEffect(() => {
    chargerConstructions();
  }, []);

  return (
    <div className="container">
      <div className="page-header">
        <h1>Liste des constructions</h1>
        <button className="button" onClick={creerConstruction}>
          Nouvelle construction
        </button>
      </div>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {constructions.map((construction) => (
          <ConstructionCard key={construction.id} construction={construction} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;