/* Clé utilisée pour stocker l'historique des parties */
const STORAGE_KEY = "shapebuilder_history";

/* Sauvegarde une nouvelle partie dans le localStorage */
export const saveGameResult = (gameResult) => {
  const existingHistory = localStorage.getItem(STORAGE_KEY);
  const history = existingHistory ? JSON.parse(existingHistory) : [];

  history.unshift(gameResult);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

/* Récupère l'historique complet des parties */
export const getGameHistory = () => {
  const existingHistory = localStorage.getItem(STORAGE_KEY);
  return existingHistory ? JSON.parse(existingHistory) : [];
};

/* Supprime tout l'historique des parties */
export const clearGameHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};