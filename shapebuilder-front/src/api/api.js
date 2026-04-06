import axios from "axios";

/* Client HTTP pour communiquer avec le backend Spring Boot */
const api = axios.create({
  baseURL: "/api",
});
export const deleteFormeFromConstruction = async (constructionId, formeId) => {
  await api.delete(`/constructions/${constructionId}/formes/${formeId}`);
};
export const getConstructions = async () => {
  const response = await api.get("/constructions");
  return response.data;
};

export const createConstruction = async (nom) => {
  const response = await api.post("/constructions", {
    nom,
    formes: [],
  });
  return response.data;
};

export const getConstructionFormes = async (constructionId) => {
  const response = await api.get(`/constructions/${constructionId}/formes`);
  return response.data;
};

export const addFormeToConstruction = async (constructionId, forme) => {
  const response = await api.post(`/constructions/${constructionId}/formes`, forme);
  return response.data;
};
/* Modifie une forme existante */
export const updateForme = async (formeId, forme) => {
  const response = await api.put(`/formes/${formeId}`, forme);
  return response.data;
};

/* Sauvegarde une partie dans la base de données */
export const savePartie = async (partie) => {
  const response = await api.post("/parties", partie);
  return response.data;
};

/* Récupère toutes les parties sauvegardées */
export const getParties = async () => {
  const response = await api.get("/parties");
  return response.data;
};
/* Supprime une construction existante */
export const deleteConstruction = async (constructionId) => {
  await api.delete(`/constructions/${constructionId}`);
};
export default api;
