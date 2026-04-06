import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  addFormeToConstruction,
  getConstructionFormes,
  deleteFormeFromConstruction,
  updateForme,
  savePartie,
} from "../api/api";
import FormeForm from "../components/FormeForm";
import FormesListCard from "../components/FormesListCard";
import CompositionBuilderCard from "../components/CompositionBuilderCard";
import { difficultyLevels, models } from "../data/models";
import {
  calculerAire,
  calculerPerimetre,
  clamp,
  getFormeVisualMetrics,
} from "../utils/shapeHelpers";

const CONSTRUCTION_NAMES_STORAGE_KEY = "shapebuilder.constructionNames";

/* Détail d'une construction */
function ConstructionDetailPage() {
  const { id } = useParams();

  const [formes, setFormes] = useState([]);
  const [error, setError] = useState("");
  const [difficulty, setDifficulty] = useState("facile");
  const [selectedModel, setSelectedModel] = useState("maison");
  const [verificationResult, setVerificationResult] = useState(null);
  const [score, setScore] = useState(0);
  const [finalResult, setFinalResult] = useState(null);
  const [editingFormeId, setEditingFormeId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [selectedFormeId, setSelectedFormeId] = useState("");
  const [placedFormes, setPlacedFormes] = useState({});
  const [dragging, setDragging] = useState(null);
  const [placementMessage, setPlacementMessage] = useState("");
  const canvasRef = useRef(null);

  const lireNomConstructionLocal = () => {
    if (typeof window === "undefined") {
      return "";
    }

    try {
      const raw = window.localStorage.getItem(CONSTRUCTION_NAMES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object") {
        return "";
      }

      return String(parsed[String(id)] || "").trim();
    } catch (e) {
      console.error(e);
      return "";
    }
  };

  /* Charge toutes les formes de la construction courante depuis l'API */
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

  /* Ajoute une forme via API puis rafraîchit l'état local */
  const ajouterForme = async (payload) => {
    try {
      await addFormeToConstruction(id, payload);
      await chargerFormes();
      setVerificationResult(null);
      setFinalResult(null);
      setScore((prev) => prev + 1);
    } catch (e) {
      setError("Erreur lors de l'ajout de la forme.");
      console.error(e);
    }
  };

  /* Supprime une forme via API puis rafraîchit l'état local */
  const supprimerForme = async (formeId) => {
    try {
      await deleteFormeFromConstruction(id, formeId);
      await chargerFormes();
      setError("");
      setVerificationResult(null);
      setFinalResult(null);
      setScore((prev) => (prev > 0 ? prev - 1 : 0));
    } catch (e) {
      setError("Erreur lors de la suppression de la forme.");
      console.error(e);
    }
  };
  /* Gestion de l'édition des formes (mode édition + saisie + sauvegarde API) */
  const commencerModification = (forme) => {
    setEditingFormeId(forme.id);

    setEditValues({
      largeur: forme.largeur || "",
      hauteur: forme.hauteur || "",
      cote: forme.cote || "",
      rayon: forme.rayon || "",
      coteA: forme.coteA || "",
      coteB: forme.coteB || "",
      coteC: forme.coteC || "",
    });
  };

  const changerValeurModification = (event) => {
    const { name, value } = event.target;

    setEditValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const enregistrerModification = async (forme) => {
    try {
      let payload = null;

      if (forme.type === "rectangle") {
        payload = {
          type: "rectangle",
          largeur: Number(editValues.largeur),
          hauteur: Number(editValues.hauteur),
        };
      }

      if (forme.type === "carre") {
        payload = {
          type: "carre",
          cote: Number(editValues.cote),
        };
      }

      if (forme.type === "cercle") {
        payload = {
          type: "cercle",
          rayon: Number(editValues.rayon),
        };
      }

      if (forme.type === "triangle") {
        payload = {
          type: "triangle",
          coteA: Number(editValues.coteA),
          coteB: Number(editValues.coteB),
          coteC: Number(editValues.coteC),
        };
      }

      await updateForme(forme.id, payload);
      await chargerFormes();

      setEditingFormeId(null);
      setEditValues({});
      setVerificationResult(null);
      setFinalResult(null);
      setError("");
    } catch (e) {
      setError("Erreur lors de la modification de la forme.");
      console.error(e);
    }
  };

  /* Compteurs utiles pour la logique de vérification */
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

  const compterFormesPlacees = () => {
    const compteur = {
      rectangle: 0,
      triangle: 0,
      carre: 0,
      cercle: 0,
    };

    Object.keys(placedFormes).forEach((formeId) => {
      const forme = formesById[formeId];
      if (forme && compteur[forme.type] !== undefined) {
        compteur[forme.type] += 1;
      }
    });

    return compteur;
  };

  /* Vérification métier : conformité au modèle sélectionné */
  const verifierConstruction = () => {
    const modele = models[selectedModel];
    const formesPlacees = compterFormesPlacees();
    const formesTotales = compterFormes();

    const manquantes = [];
    const enTrop = [];

    Object.keys(modele.formes).forEach((type) => {
      const attendu = modele.formes[type];
      const placees = formesPlacees[type] || 0;
      const total = formesTotales[type] || 0;

      if (placees < attendu) {
        manquantes.push(`${type} : ${attendu - placees}`);
      }

      if (total > attendu) {
        enTrop.push(`${type} : ${total - attendu}`);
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

    setFinalResult({
      gagne: succes,
      modele: modele.nom,
      niveau: difficultyLevels[difficulty].nom,
      scoreFinal: succes ? score + 5 : score,
      nombreFormes: formes.length,
    });
  };
  /* Persiste le résultat final d'une partie dans la base */
  const terminerPartie = async () => {
    if (!finalResult) {
      return;
    }

    try {
      const constructionNom = lireNomConstructionLocal();
      const partie = {
        datePartie: new Date().toLocaleString(),
        modele: finalResult.modele,
        niveau: finalResult.niveau,
        scoreFinal: finalResult.scoreFinal,
        gagne: finalResult.gagne,
        nombreFormes: finalResult.nombreFormes,
        constructionId: Number(id),
        constructionNom: constructionNom || `Construction #${id}`,
      };

      await savePartie(partie);
      alert("Partie sauvegardée dans la base de données.");
    } catch (e) {
      setError("Erreur lors de la sauvegarde de la partie.");
      console.error(e);
    }
  };

  /* Chargement initial de la page */
  useEffect(() => {
    chargerFormes();
  }, [id]);

  /* Données dérivées de l'état (modèle actif, inventaire, pièces placées) */
  const availableModels = difficultyLevels[difficulty].modelesDisponibles;
  const allowedShapes = difficultyLevels[difficulty].formesAutorisees;
  const selectedModelDefinition = models[selectedModel] || models.maison;
  const formesById = {};

  formes.forEach((forme) => {
    formesById[String(forme.id)] = forme;
  });

  const usedFormeIds = new Set(
    Object.keys(placedFormes).filter((formeId) => Boolean(formesById[formeId]))
  );
  const selectedForme = selectedFormeId ? formesById[selectedFormeId] || null : null;
  const formesDisponibles = formes.filter((forme) => !usedFormeIds.has(String(forme.id)));
  const totalPiecesAttendues = Object.values(selectedModelDefinition.formes).reduce(
    (total, count) => total + count,
    0
  );
  const formesPlaceesSurCanvas = Object.keys(placedFormes)
    .filter((formeId) => Boolean(formesById[formeId]))
    .map((formeId) => {
      const forme = formesById[formeId];
      const metrics = getFormeVisualMetrics(forme);
      const savedPosition = placedFormes[formeId] || {};
      const x = clamp(
        Number.isFinite(savedPosition.x) ? savedPosition.x : 50 - metrics.w / 2,
        0,
        100 - metrics.w
      );
      const y = clamp(
        Number.isFinite(savedPosition.y) ? savedPosition.y : 50 - metrics.h / 2,
        0,
        100 - metrics.h
      );

      return {
        forme,
        metrics,
        x,
        y,
      };
    });
  const piecesPlacees = formesPlaceesSurCanvas.length;

  /* Nettoie les états de placement si la liste backend change */
  useEffect(() => {
    setPlacedFormes((prev) => {
      const next = {};

      Object.entries(prev).forEach(([formeId, position]) => {
        if (formesById[formeId]) {
          next[formeId] = position;
        }
      });

      const previousKeys = Object.keys(prev);
      const nextKeys = Object.keys(next);

      if (
        previousKeys.length === nextKeys.length &&
        previousKeys.every((key) => next[key] === prev[key])
      ) {
        return prev;
      }

      return next;
    });
  }, [formes]);

  /* Désélectionne une forme qui n'existe plus après update/delete */
  useEffect(() => {
    if (selectedFormeId && !formesById[selectedFormeId]) {
      setSelectedFormeId("");
    }
  }, [formes, selectedFormeId]);

  /* Mécanisme drag & drop global (mousemove + mouseup) */
  useEffect(() => {
    if (!dragging) {
      return;
    }

    const onPointerMove = (event) => {
      const canvasElement = canvasRef.current;
      const forme = formesById[dragging.formeId];

      if (!canvasElement || !forme) {
        return;
      }

      const rect = canvasElement.getBoundingClientRect();
      const metrics = getFormeVisualMetrics(forme);
      const xPercent =
        ((event.clientX - rect.left - dragging.offsetX) / rect.width) * 100;
      const yPercent =
        ((event.clientY - rect.top - dragging.offsetY) / rect.height) * 100;

      setPlacedFormes((prev) => ({
        ...prev,
        [dragging.formeId]: {
          x: clamp(xPercent, 0, 100 - metrics.w),
          y: clamp(yPercent, 0, 100 - metrics.h),
        },
      }));
    };

    const onPointerUp = () => {
      setDragging(null);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [dragging, formes]);

  /* Handlers du builder : sélection, placement, drag, retrait */
  const choisirForme = (formeId) => {
    setSelectedFormeId(String(formeId));
    setPlacementMessage("");
  };

  const reinitialiserPlacement = () => {
    setPlacedFormes({});
    setSelectedFormeId("");
    setDragging(null);
    setPlacementMessage("");
  };

  const retirerFormeDuCanvas = (formeId) => {
    setPlacedFormes((prev) => {
      const next = { ...prev };
      delete next[String(formeId)];
      return next;
    });
    setPlacementMessage("Forme retirée du dessin.");
  };

  const placerFormeAuPoint = (clientX, clientY) => {
    const canvasElement = canvasRef.current;

    if (!canvasElement) {
      return;
    }

    if (!selectedForme) {
      setPlacementMessage("Sélectionnez d'abord une forme dans la colonne de gauche.");
      return;
    }

    const rect = canvasElement.getBoundingClientRect();
    const metrics = getFormeVisualMetrics(selectedForme);
    const xPercent = ((clientX - rect.left) / rect.width) * 100 - metrics.w / 2;
    const yPercent = ((clientY - rect.top) / rect.height) * 100 - metrics.h / 2;

    setPlacedFormes((prev) => ({
      ...prev,
      [selectedFormeId]: {
        x: clamp(xPercent, 0, 100 - metrics.w),
        y: clamp(yPercent, 0, 100 - metrics.h),
      },
    }));

    setSelectedFormeId("");
    setPlacementMessage("");
  };

  const gererClickCanvas = (event) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    placerFormeAuPoint(event.clientX, event.clientY);
  };

  const commencerDragForme = (event, formeId) => {
    event.preventDefault();
    event.stopPropagation();

    const canvasElement = canvasRef.current;
    const forme = formesById[formeId];
    const position = placedFormes[formeId];

    if (!canvasElement || !forme || !position) {
      return;
    }

    const rect = canvasElement.getBoundingClientRect();
    const leftPx = rect.left + (position.x / 100) * rect.width;
    const topPx = rect.top + (position.y / 100) * rect.height;

    setDragging({
      formeId,
      offsetX: event.clientX - leftPx,
      offsetY: event.clientY - topPx,
    });
    setPlacementMessage("");
  };

  /* Résumé global de la construction */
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
        <FormesListCard
          formes={formes}
          editingFormeId={editingFormeId}
          editValues={editValues}
          onStartEdit={commencerModification}
          onDelete={supprimerForme}
          onEditChange={changerValeurModification}
          onSaveEdit={enregistrerModification}
          onCancelEdit={() => {
            setEditingFormeId(null);
            setEditValues({});
          }}
        />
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
            setFinalResult(null);
            setScore(0);
            reinitialiserPlacement();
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
            setFinalResult(null);
            setScore(0);
            reinitialiserPlacement();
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
            {Object.entries(selectedModelDefinition.formes).map(([type, quantite]) => (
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
              <p>Construction correcte </p>
            ) : (
              <>
                <p>Construction incorrecte </p>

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

      <CompositionBuilderCard
        selectedModelDefinition={selectedModelDefinition}
        piecesPlacees={piecesPlacees}
        totalPiecesAttendues={totalPiecesAttendues}
        formesDisponibles={formesDisponibles}
        selectedFormeId={selectedFormeId}
        onChooseForme={choisirForme}
        formesPlaceesSurCanvas={formesPlaceesSurCanvas}
        onRemoveForme={retirerFormeDuCanvas}
        canvasRef={canvasRef}
        onCanvasClick={gererClickCanvas}
        onStartDragForme={commencerDragForme}
        selectedForme={selectedForme}
        placementMessage={placementMessage}
      />

      <div className="card">
        <h2>Score</h2>
        <p><strong>{score} points</strong></p>
      </div>
      {finalResult && (
        <div className={`card final-card ${finalResult.gagne ? "final-success" : "final-fail"}`}>
          <h2>Résultat final</h2>
          <p><strong>Modèle choisi :</strong> {finalResult.modele}</p>
          <p><strong>Niveau :</strong> {finalResult.niveau}</p>
          <p><strong>Nombre de formes utilisées :</strong> {finalResult.nombreFormes}</p>
          <p><strong>Score final :</strong> {finalResult.scoreFinal} points</p>
          {finalResult.gagne ? (
            <p><strong>Bravo ! Vous avez réussi la construction.</strong></p>
          ) : (
            <p><strong>La construction n'est pas encore correcte.</strong></p>
          )}
          <button className="button" onClick={terminerPartie}>
            Terminer la partie
          </button>
        </div>
      )}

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
