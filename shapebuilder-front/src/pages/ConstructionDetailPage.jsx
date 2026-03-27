import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  addFormeToConstruction,
  getConstructionFormes,
  deleteFormeFromConstruction,
} from "../api/api";
import FormeForm from "../components/FormeForm";
import { difficultyLevels, models } from "../data/models";

/* Calcul de l'aire d'une forme */
const calculerAire = (forme) => {
  if (forme.type === "rectangle") {
    return forme.largeur * forme.hauteur;
  }

  if (forme.type === "carre") {
    return forme.cote * forme.cote;
  }

  if (forme.type === "cercle") {
    return Math.PI * forme.rayon * forme.rayon;
  }

  if (forme.type === "triangle") {
    const p = (forme.coteA + forme.coteB + forme.coteC) / 2;
    return Math.sqrt(p * (p - forme.coteA) * (p - forme.coteB) * (p - forme.coteC));
  }

  return 0;
};

/* Calcul du périmètre d'une forme */
const calculerPerimetre = (forme) => {
  if (forme.type === "rectangle") {
    return 2 * (forme.largeur + forme.hauteur);
  }

  if (forme.type === "carre") {
    return 4 * forme.cote;
  }

  if (forme.type === "cercle") {
    return 2 * Math.PI * forme.rayon;
  }

  if (forme.type === "triangle") {
    return forme.coteA + forme.coteB + forme.coteC;
  }

  return 0;
};

/* Libellé lisible pour l'affichage */
const getNomForme = (forme) => {
  if (forme.nom) {
    return forme.nom;
  }

  if (forme.type === "rectangle") {
    return "Rectangle";
  }

  if (forme.type === "carre") {
    return "Carré";
  }

  if (forme.type === "cercle") {
    return "Cercle";
  }

  if (forme.type === "triangle") {
    return "Triangle";
  }

  return "Forme";
};

/* Détail d'une construction */
function ConstructionDetailPage() {
  const { id } = useParams();

  const [formes, setFormes] = useState([]);
  const [error, setError] = useState("");
  const [difficulty, setDifficulty] = useState("facile");
  const [selectedModel, setSelectedModel] = useState("maison");
  const [verificationResult, setVerificationResult] = useState(null);
  const [score, setScore] = useState(0);

  const chargerFormes = async () => {
    try {
      const data = await getConstructionFormes(id);
      setFormes(data);
      setError("");
    } catch (e) {
      setError("Erreur lors du chargement des formes.");
      console.error(e);
    }
  };

  /* Ajoute une forme et augmente le score de 1 point */
  const ajouterForme = async (payload) => {
    try {
      await addFormeToConstruction(id, payload);
      await chargerFormes();
      setVerificationResult(null);
      setScore((prev) => prev + 1);
    } catch (e) {
      setError("Erreur lors de l'ajout de la forme.");
      console.error(e);
    }
  };

  /* Supprime une forme et retire 1 point du score */
  const supprimerForme = async (formeId) => {
    try {
      await deleteFormeFromConstruction(id, formeId);
      await chargerFormes();
      setError("");
      setVerificationResult(null);
      setScore((prev) => (prev > 0 ? prev - 1 : 0));
    } catch (e) {
      setError("Erreur lors de la suppression de la forme.");
      console.error(e);
    }
  };

  /* Compte les formes présentes dans la construction */
  const compterFormes = () => {
    const compteur = {
      rectangle: 0,
      triangle: 0,
      carre: 0,
      cercle: 0,
    };

    formes.forEach((forme) => {
      if (compteur[forme.type] !== undefined) {
        compteur[forme.type] += 1;
      }
    });

    return compteur;
  };

  /* Vérifie si la construction correspond au modèle choisi */
  const verifierConstruction = () => {
    const modele = models[selectedModel];
    const formesActuelles = compterFormes();

    const manquantes = [];
    const enTrop = [];

    Object.keys(modele.formes).forEach((type) => {
      const attendu = modele.formes[type];
      const actuel = formesActuelles[type] || 0;

      if (actuel < attendu) {
        manquantes.push(`${type} : ${attendu - actuel}`);
      }

      if (actuel > attendu) {
        enTrop.push(`${type} : ${actuel - attendu}`);
      }
    });

    const succes = manquantes.length === 0 && enTrop.length === 0;

   /* Ajoute un bonus de 5 points si la construction est correcte */
   if (succes) {
     setScore((prev) => prev + 5);
   }
    setVerificationResult({
      succes,
      manquantes,
      enTrop,
      modele: modele.nom,
    });
  };

  useEffect(() => {
    chargerFormes();
  }, [id]);
const availableModels = difficultyLevels[difficulty].modelesDisponibles;
const allowedShapes = difficultyLevels[difficulty].formesAutorisees;

  const aireTotale = formes.reduce((total, forme) => total + calculerAire(forme), 0);
  const perimetreTotal = formes.reduce((total, forme) => total + calculerPerimetre(forme), 0);

  return (
    <div className="container">
      <div className="page-header">
        <h1>Détail de la construction #{id}</h1>

        <Link to="/" className="button">
          Retour
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="detail-layout">
        <div className="card">
          <h2>Liste des formes</h2>

          {formes.length === 0 ? (
            <p>Aucune forme dans cette construction.</p>
          ) : (
            <div className="formes-grid">
              {formes.map((forme, index) => (
                <div className="forme-card" key={forme.id ?? index}>
                  <h3>{getNomForme(forme)}</h3>
                  <p><strong>Type :</strong> {forme.type}</p>

                  {forme.type === "rectangle" && (
                    <>
                      <p><strong>Largeur :</strong> {forme.largeur}</p>
                      <p><strong>Hauteur :</strong> {forme.hauteur}</p>
                    </>
                  )}

                  {forme.type === "carre" && (
                    <p><strong>Côté :</strong> {forme.cote}</p>
                  )}

                  {forme.type === "cercle" && (
                    <p><strong>Rayon :</strong> {forme.rayon}</p>
                  )}

                  {forme.type === "triangle" && (
                    <>
                      <p><strong>Côté A :</strong> {forme.coteA}</p>
                      <p><strong>Côté B :</strong> {forme.coteB}</p>
                      <p><strong>Côté C :</strong> {forme.coteC}</p>
                    </>
                  )}

                  <p><strong>Aire :</strong> {calculerAire(forme).toFixed(2)}</p>
                  <p><strong>Périmètre :</strong> {calculerPerimetre(forme).toFixed(2)}</p>

                  <button
                    className="button danger"
                    onClick={() => supprimerForme(forme.id)}
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

     <FormeForm onSubmit={ajouterForme} allowedShapes={allowedShapes} />
    </div>
    <div className="card">
      <h2>Niveau de difficulté</h2>

      <label>Niveau</label>
      <select
        value={difficulty}
        onChange={(e) => {
          const newDifficulty = e.target.value;
          setDifficulty(newDifficulty);
          setSelectedModel(difficultyLevels[newDifficulty].modelesDisponibles[0]);
          setVerificationResult(null);
          setScore(0);
        }}
      >
        <option value="facile">Facile</option>
        <option value="difficile">Difficile</option>
      </select>

      <p><strong>Formes autorisées :</strong> {allowedShapes.join(", ")}</p>
    </div>

      <div className="card">
        <h2>Choix du modèle</h2>

        <label>Modèle à construire</label>
        <select
          value={selectedModel}
          onChange={(e) => {
            setSelectedModel(e.target.value);
            setVerificationResult(null);
            setScore(0);
          }}
        >
          {availableModels.map((modelKey) => (
            <option key={modelKey} value={modelKey}>
              {models[modelKey].nom}
            </option>
          ))}
        </select>

        <div className="model-info">
          <p><strong>Formes attendues :</strong></p>
          <ul>
            {Object.entries(models[selectedModel].formes).map(([type, quantite]) => (
              <li key={type}>
                {type} : {quantite}
              </li>
            ))}
          </ul>
        </div>

        <button className="button" onClick={verifierConstruction}>
          Vérifier
        </button>

        {verificationResult && (
          <div className={`result-box ${verificationResult.succes ? "success" : "error-box"}`}>
            <h3>Résultat</h3>
            <p><strong>Modèle :</strong> {verificationResult.modele}</p>

            {verificationResult.succes ? (
              <p>Construction correcte ✅</p>
            ) : (
              <>
                <p>Construction incorrecte ❌</p>

                {verificationResult.manquantes.length > 0 && (
                  <div>
                    <p><strong>Formes manquantes :</strong></p>
                    <ul>
                      {verificationResult.manquantes.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {verificationResult.enTrop.length > 0 && (
                  <div>
                    <p><strong>Formes en trop :</strong></p>
                    <ul>
                      {verificationResult.enTrop.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

     <div className="card">
       <h2>Score</h2>
       <p><strong>{score} points</strong></p>
     </div>

      <div className="card">
        <h2>Résumé de la construction</h2>
        <p><strong>Nombre total de formes :</strong> {formes.length}</p>
        <p><strong>Aire totale :</strong> {aireTotale.toFixed(2)}</p>
        <p><strong>Périmètre total :</strong> {perimetreTotal.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ConstructionDetailPage;