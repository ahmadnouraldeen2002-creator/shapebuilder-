import { useEffect, useState } from "react";
import { createConstruction, getConstructions, getParties, deleteConstruction } from "../api/api";
import ConstructionCard from "../components/ConstructionCard";

const CONSTRUCTION_NAMES_STORAGE_KEY = "shapebuilder.constructionNames";

const chargerNomsLocaux = () => {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(CONSTRUCTION_NAMES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    console.error(error);
    return {};
  }
};

const enregistrerNomsLocaux = (namesMap) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CONSTRUCTION_NAMES_STORAGE_KEY, JSON.stringify(namesMap));
};

/* Page d'accueil : liste des constructions et historique */
function HomePage() {
  const [constructions, setConstructions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [constructionNames, setConstructionNames] = useState(() => chargerNomsLocaux());

  const fusionnerNoms = (items, localNames = constructionNames) =>
    items.map((construction) => {
      const nomApi = String(construction.nom || "").trim();
      const nomLocal = localNames[String(construction.id)] || "";

      return {
        ...construction,
        nom: nomApi || nomLocal,
      };
    });

  const chargerConstructions = async () => {
    try {
      setLoading(true);
      const data = await getConstructions();
      const nomsDepuisApi = {};

      data.forEach((construction) => {
        const nomApi = String(construction.nom || "").trim();
        if (nomApi) {
          nomsDepuisApi[String(construction.id)] = nomApi;
        }
      });

      if (Object.keys(nomsDepuisApi).length > 0) {
        setConstructionNames((prev) => {
          const next = { ...prev, ...nomsDepuisApi };
          enregistrerNomsLocaux(next);
          return next;
        });
      }

      setConstructions(fusionnerNoms(data, { ...constructionNames, ...nomsDepuisApi }));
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

      const nomsDepuisHistorique = {};
      data.forEach((partie) => {
        const idConstruction = String(partie.constructionId || "").trim();
        const nomConstruction = String(partie.constructionNom || "").trim();
        if (idConstruction && nomConstruction) {
          nomsDepuisHistorique[idConstruction] = nomConstruction;
        }
      });

      if (Object.keys(nomsDepuisHistorique).length > 0) {
        setConstructionNames((prev) => {
          const next = { ...prev, ...nomsDepuisHistorique };
          enregistrerNomsLocaux(next);
          return next;
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getNomConstructionHistorique = (partie) => {
    const nomDepuisPartie = String(partie.constructionNom || "").trim();
    if (nomDepuisPartie) {
      return nomDepuisPartie;
    }

    const nomLocal = String(constructionNames[String(partie.constructionId)] || "").trim();
    if (nomLocal) {
      return nomLocal;
    }

    return `Construction #${partie.constructionId}`;
  };

  /* Demande un nom puis crée une nouvelle construction */
  const creerConstruction = async () => {
    const nomSaisi = window.prompt("Nom de la nouvelle construction :");
    if (nomSaisi === null) {
      return;
    }

    const nom = nomSaisi.trim();
    if (!nom) {
      setError("Veuillez saisir un nom de construction.");
      return;
    }

    try {
      const createdConstruction = await createConstruction(nom);
      if (createdConstruction?.id) {
        setConstructionNames((prev) => {
          const next = { ...prev, [String(createdConstruction.id)]: nom };
          enregistrerNomsLocaux(next);
          return next;
        });
      }
      setError("");
      await chargerConstructions();
    } catch (e) {
      const backendMessage = e?.response?.data?.message;
      setError(
        backendMessage
          ? `Erreur lors de la création de la construction: ${backendMessage}`
          : "Erreur lors de la création de la construction."
      );
      console.error(e);
    }
  };
  /* Supprime une construction puis recharge la liste */
  const supprimerConstruction = async (constructionId) => {
    try {
      await deleteConstruction(constructionId);
      setConstructionNames((prev) => {
        const next = { ...prev };
        delete next[String(constructionId)];
        enregistrerNomsLocaux(next);
        return next;
      });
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
                <p><strong>Construction liée :</strong> {getNomConstructionHistorique(partie)}</p>
                <p><strong>ID construction :</strong> #{partie.constructionId}</p>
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
