/* Calculs géométriques de base utilisés dans la page détail */
export const calculerAire = (forme) => {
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

/* Calcule le périmètre selon le type réel de la forme */
export const calculerPerimetre = (forme) => {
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

/* Retourne un libellé lisible à afficher dans l'UI */
export const getNomForme = (forme) => {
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

/* Palette centralisée pour garder une cohérence visuelle des types */
export const shapePalette = {
  rectangle: {
    solid: "#2563eb",
    ghostBg: "rgba(37, 99, 235, 0.20)",
    ghostBorder: "rgba(37, 99, 235, 0.65)",
  },
  carre: {
    solid: "#f59e0b",
    ghostBg: "rgba(245, 158, 11, 0.20)",
    ghostBorder: "rgba(245, 158, 11, 0.65)",
  },
  cercle: {
    solid: "#06b6d4",
    ghostBg: "rgba(6, 182, 212, 0.20)",
    ghostBorder: "rgba(6, 182, 212, 0.65)",
  },
  triangle: {
    solid: "#ef4444",
    ghostBg: "rgba(239, 68, 68, 0.20)",
    ghostBorder: "rgba(239, 68, 68, 0.65)",
  },
};

/* Outil utilitaire pour limiter une valeur dans un intervalle */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/* Sécurise les dimensions utilisateur (fallback si valeur invalide) */
const toPositiveNumber = (value, fallback) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return fallback;
  }

  return numeric;
};

/* Résumé texte des dimensions (utile dans les cartes et tooltips) */
export const getDimensionsResume = (forme) => {
  if (!forme) {
    return "taille standard";
  }

  if (forme.type === "rectangle") {
    return `${forme.largeur} x ${forme.hauteur}`;
  }

  if (forme.type === "carre") {
    return `côté ${forme.cote}`;
  }

  if (forme.type === "cercle") {
    return `rayon ${forme.rayon}`;
  }

  if (forme.type === "triangle") {
    return `${forme.coteA}/${forme.coteB}/${forme.coteC}`;
  }

  return "taille standard";
};

/* Convertit les dimensions métier en facteur visuel d'affichage */
const getShapeScale = (forme) => {
  let scaleX = 1;
  let scaleY = 1;

  if (forme.type === "rectangle") {
    const largeur = toPositiveNumber(forme.largeur, 10);
    const hauteur = toPositiveNumber(forme.hauteur, 8);
    scaleX = largeur / 10;
    scaleY = hauteur / 8;
  }

  if (forme.type === "carre") {
    const cote = toPositiveNumber(forme.cote, 8);
    scaleX = cote / 8;
    scaleY = cote / 8;
  }

  if (forme.type === "cercle") {
    const rayon = toPositiveNumber(forme.rayon, 5);
    const scale = rayon / 5;
    scaleX = scale;
    scaleY = scale;
  }

  if (forme.type === "triangle") {
    const coteA = toPositiveNumber(forme.coteA, 8);
    const coteB = toPositiveNumber(forme.coteB, 8);
    const coteC = toPositiveNumber(forme.coteC, 8);
    const moyenne = (coteA + coteB + coteC) / 3;
    const scale = moyenne / 8;
    scaleX = scale;
    scaleY = scale;
  }

  return {
    x: clamp(scaleX, 0.55, 2.2),
    y: clamp(scaleY, 0.55, 2.2),
  };
};

/* Taille visuelle de référence pour chaque type de forme */
const getShapeBaseSize = (formeType) => {
  if (formeType === "rectangle") {
    return { w: 18, h: 14 };
  }

  if (formeType === "carre") {
    return { w: 14, h: 14 };
  }

  if (formeType === "cercle") {
    return { w: 14, h: 14 };
  }

  if (formeType === "triangle") {
    return { w: 16, h: 14 };
  }

  return { w: 14, h: 14 };
};

/* Combine taille de base + facteur d'échelle pour le rendu canvas */
export const getFormeVisualMetrics = (forme) => {
  const base = getShapeBaseSize(forme.type);
  const scale = getShapeScale(forme);

  return {
    w: base.w * scale.x,
    h: base.h * scale.y,
    label: getDimensionsResume(forme),
  };
};
