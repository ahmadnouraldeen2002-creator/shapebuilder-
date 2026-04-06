import {
  clamp,
  getDimensionsResume,
  getFormeVisualMetrics,
  getNomForme,
  shapePalette,
} from "../utils/shapeHelpers";

/* Carte de construction visuelle :
   - réserve de pièces disponibles
   - pièces déjà posées
   - zone de dessin avec drag & drop */
function CompositionBuilderCard({
  selectedModelDefinition,
  piecesPlacees,
  totalPiecesAttendues,
  formesDisponibles,
  selectedFormeId,
  onChooseForme,
  formesPlaceesSurCanvas,
  onRemoveForme,
  canvasRef,
  onCanvasClick,
  onStartDragForme,
  selectedForme,
  placementMessage,
}) {
  const formesTrieesPourCanvas = [...formesPlaceesSurCanvas].sort((a, b) => {
    const surfaceA = a.metrics.w * a.metrics.h;
    const surfaceB = b.metrics.w * b.metrics.h;

    if (surfaceB !== surfaceA) {
      return surfaceB - surfaceA;
    }

    return Number(a.forme.id || 0) - Number(b.forme.id || 0);
  });

  return (
    <div className="card composition-card">
      {/* En-tête de progression : pièces placées / attendues */}
      <div className="composition-header">
        <h2>Assemblage visuel du modèle</h2>
        <p>
          {piecesPlacees}/{totalPiecesAttendues} pièces placées
        </p>
      </div>

      <div className="composition-workspace">
        {/* Colonne gauche : inventaire des formes */}
        <div className="shape-tray">
          <h3>Pièces disponibles</h3>

          {formesDisponibles.length === 0 ? (
            <p className="tray-empty">Toutes les pièces sont placées.</p>
          ) : (
            <div className="tray-list">
              {formesDisponibles.map((forme) => {
                const palette = shapePalette[forme.type] || shapePalette.rectangle;
                const metrics = getFormeVisualMetrics(forme);
                const previewWidth = clamp(metrics.w * 2, 16, 54);
                const previewHeight = clamp(metrics.h * 1.7, 14, 34);

                return (
                  <button
                    key={forme.id}
                    type="button"
                    className={`tray-item ${selectedFormeId === String(forme.id) ? "selected" : ""}`}
                    onClick={() => onChooseForme(forme.id)}
                  >
                    <div className="tray-visual-row">
                      <span
                        className={`tray-shape-preview ${forme.type}`}
                        aria-hidden="true"
                        style={{
                          "--preview-w": `${previewWidth}px`,
                          "--preview-h": `${previewHeight}px`,
                          "--preview-color": palette.solid,
                          "--preview-border": palette.ghostBorder,
                        }}
                      />
                      <span className={`tray-chip ${forme.type}`}>
                        {getNomForme(forme)}
                      </span>
                    </div>
                    <span className="tray-meta">{getDimensionsResume(forme)}</span>
                  </button>
                );
              })}
            </div>
          )}

          <h3 className="tray-section-title">Pièces placées</h3>
          {formesPlaceesSurCanvas.length === 0 ? (
            <p className="tray-empty">Aucune pièce sur le dessin.</p>
          ) : (
            <div className="tray-list">
              {formesPlaceesSurCanvas.map((item) => {
                const palette = shapePalette[item.forme.type] || shapePalette.rectangle;
                const previewWidth = clamp(item.metrics.w * 2, 16, 54);
                const previewHeight = clamp(item.metrics.h * 1.7, 14, 34);

                return (
                  <div className="tray-item placed-row" key={item.forme.id}>
                    <div className="tray-visual-row">
                      <span
                        className={`tray-shape-preview ${item.forme.type}`}
                        aria-hidden="true"
                        style={{
                          "--preview-w": `${previewWidth}px`,
                          "--preview-h": `${previewHeight}px`,
                          "--preview-color": palette.solid,
                          "--preview-border": palette.ghostBorder,
                        }}
                      />
                      <span className={`tray-chip ${item.forme.type}`}>
                        {getNomForme(item.forme)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="tray-remove"
                      onClick={() => onRemoveForme(item.forme.id)}
                    >
                      Retirer
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Zone droite : canvas interactif (pose + déplacement) */}
        <div className="composition-canvas-wrapper">
          <div
            ref={canvasRef}
            className="composition-canvas"
            role="img"
            aria-label={`Aperçu visuel du modèle ${selectedModelDefinition.nom}`}
            onClick={onCanvasClick}
          >
            {formesTrieesPourCanvas.map((item, index) => {
              const palette = shapePalette[item.forme.type] || shapePalette.rectangle;
              return (
                /* Une forme rendue sur le canvas, déplaçable à la souris */
                <button
                  key={item.forme.id}
                  type="button"
                  className={`composition-piece draggable-shape ${item.forme.type} placed`}
                  style={{
                    "--x": `${item.x}%`,
                    "--y": `${item.y}%`,
                    "--w": `${item.metrics.w}%`,
                    "--h": `${item.metrics.h}%`,
                    "--z": String(index + 1),
                    "--rotate": "0deg",
                    "--piece-color": palette.solid,
                    "--piece-ghost-bg": palette.ghostBg,
                    "--piece-ghost-border": palette.ghostBorder,
                  }}
                  title={`${getNomForme(item.forme)} (${item.metrics.label})`}
                  onPointerDown={(event) =>
                    onStartDragForme(event, String(item.forme.id))
                  }
                >
                  <span className="piece-hint drag-hint">↕</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="composition-help">
        Sélectionnez une forme à gauche puis cliquez sur le dessin pour la déposer.
      </p>
      {/* Aides contextuelles utilisateur */}
      {placementMessage && <p className="composition-help secondary">{placementMessage}</p>}
      {selectedForme && (
        <p className="composition-help secondary">
          Forme sélectionnée : {getNomForme(selectedForme)} ({getDimensionsResume(selectedForme)})
        </p>
      )}
      <p className="composition-help secondary">
        Ensuite glissez la forme avec la souris et placez-la où vous voulez.
      </p>
      <p className="composition-help secondary">
        Taille de référence (1x): rectangle 10x8, carré 8, cercle rayon 5, triangle côté moyen 8.
      </p>
    </div>
  );
}

export default CompositionBuilderCard;
