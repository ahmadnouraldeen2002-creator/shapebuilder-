import {
  calculerAire,
  calculerPerimetre,
  getNomForme,
} from "../utils/shapeHelpers";

/* Carte dédiée à la gestion des formes de la construction :
   - affichage
   - suppression
   - édition inline */
function FormesListCard({
  formes,
  editingFormeId,
  editValues,
  onStartEdit,
  onDelete,
  onEditChange,
  onSaveEdit,
  onCancelEdit,
}) {
  return (
    <div className="card">
      <h2>Liste des formes</h2>

      {/* État vide : aucune forme encore ajoutée */}
      {formes.length === 0 ? (
        <p>Aucune forme dans cette construction.</p>
      ) : (
        <div className="formes-grid">
          {formes.map((forme, index) => (
            <div className="forme-card" key={forme.id ?? index}>
              {/* Bloc informations : type + dimensions + métriques */}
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

              {/* Actions principales sur une forme */}
              <button className="button secondary" onClick={() => onStartEdit(forme)}>
                Modifier
              </button>
              <button className="button danger" onClick={() => onDelete(forme.id)}>
                Supprimer
              </button>

              {/* Formulaire d'édition contextuel (affiché pour la forme sélectionnée) */}
              {editingFormeId === forme.id && (
                <div className="edit-box">
                  <h4>Modification</h4>

                  {forme.type === "rectangle" && (
                    <>
                      <label>Largeur</label>
                      <input
                        type="number"
                        name="largeur"
                        value={editValues.largeur}
                        onChange={onEditChange}
                      />

                      <label>Hauteur</label>
                      <input
                        type="number"
                        name="hauteur"
                        value={editValues.hauteur}
                        onChange={onEditChange}
                      />
                    </>
                  )}

                  {forme.type === "carre" && (
                    <>
                      <label>Côté</label>
                      <input
                        type="number"
                        name="cote"
                        value={editValues.cote}
                        onChange={onEditChange}
                      />
                    </>
                  )}

                  {forme.type === "cercle" && (
                    <>
                      <label>Rayon</label>
                      <input
                        type="number"
                        name="rayon"
                        value={editValues.rayon}
                        onChange={onEditChange}
                      />
                    </>
                  )}

                  {forme.type === "triangle" && (
                    <>
                      <label>Côté A</label>
                      <input
                        type="number"
                        name="coteA"
                        value={editValues.coteA}
                        onChange={onEditChange}
                      />

                      <label>Côté B</label>
                      <input
                        type="number"
                        name="coteB"
                        value={editValues.coteB}
                        onChange={onEditChange}
                      />

                      <label>Côté C</label>
                      <input
                        type="number"
                        name="coteC"
                        value={editValues.coteC}
                        onChange={onEditChange}
                      />
                    </>
                  )}

                  <div className="edit-actions">
                    <button className="button" onClick={() => onSaveEdit(forme)}>
                      Enregistrer
                    </button>
                    <button className="button secondary" onClick={onCancelEdit}>
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FormesListCard;
