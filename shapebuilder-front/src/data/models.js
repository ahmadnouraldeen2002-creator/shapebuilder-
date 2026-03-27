/* Définition des niveaux et des modèles du jeu */
export const difficultyLevels = {
  facile: {
    nom: "Facile",
    modelesDisponibles: ["maison", "bateau"],
    formesAutorisees: ["rectangle", "triangle", "carre"],
  },
  difficile: {
    nom: "Difficile",
    modelesDisponibles: ["maison", "bateau", "voiture"],
    formesAutorisees: ["rectangle", "triangle", "carre", "cercle"],
  },
};

export const models = {
  maison: {
    nom: "Maison",
    formes: {
      rectangle: 1,
      triangle: 1,
      carre: 2,
      cercle: 0,
    },
  },
  bateau: {
    nom: "Bateau",
    formes: {
      rectangle: 1,
      triangle: 2,
      carre: 0,
      cercle: 0,
    },
  },
  voiture: {
    nom: "Voiture",
    formes: {
      rectangle: 1,
      triangle: 0,
      carre: 1,
      cercle: 2,
    },
  },
};