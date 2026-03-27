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

export const createConstruction = async () => {
  const response = await api.post("/constructions", {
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

export default api;