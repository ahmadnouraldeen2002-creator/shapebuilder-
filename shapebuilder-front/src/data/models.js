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
    layout: [
      { id: "maison-corps", type: "rectangle", x: 28, y: 40, w: 44, h: 40, z: 2, rotate: 0 },
      { id: "maison-toit", type: "triangle", x: 24, y: 18, w: 52, h: 24, z: 3, rotate: 0 },
      { id: "maison-fenetre-gauche", type: "carre", x: 34, y: 54, w: 12, h: 12, z: 4, rotate: 0 },
      { id: "maison-fenetre-droite", type: "carre", x: 54, y: 54, w: 12, h: 12, z: 4, rotate: 0 },
    ],
  },
  bateau: {
    nom: "Bateau",
    formes: {
      rectangle: 1,
      triangle: 2,
      carre: 0,
      cercle: 0,
    },
    layout: [
      { id: "bateau-coque", type: "rectangle", x: 24, y: 60, w: 52, h: 14, z: 2, rotate: 0 },
      { id: "bateau-voile-arriere", type: "triangle", x: 30, y: 34, w: 22, h: 28, z: 3, rotate: 0 },
      { id: "bateau-voile-avant", type: "triangle", x: 48, y: 28, w: 24, h: 34, z: 3, rotate: 0 },
    ],
  },
  voiture: {
    nom: "Voiture",
    formes: {
      rectangle: 1,
      triangle: 0,
      carre: 1,
      cercle: 2,
    },
    layout: [
      { id: "voiture-corps", type: "rectangle", x: 24, y: 48, w: 52, h: 20, z: 2, rotate: 0 },
      { id: "voiture-cabine", type: "carre", x: 44, y: 34, w: 16, h: 16, z: 3, rotate: 0 },
      { id: "voiture-roue-gauche", type: "cercle", x: 30, y: 62, w: 14, h: 14, z: 4, rotate: 0 },
      { id: "voiture-roue-droite", type: "cercle", x: 56, y: 62, w: 14, h: 14, z: 4, rotate: 0 },
    ],
  },
};
