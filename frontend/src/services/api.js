import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// ── Animals ─────────────────────────────────────────────────────────────────
export const getAnimals = (params = {}) => api.get("/animals/", { params });
export const getAnimal = (id) => api.get(`/animals/${id}/`);
export const createAnimal = (data) => api.post("/animals/", data);
export const updateAnimal = (id, data) => api.put(`/animals/${id}/`, data);
export const deleteAnimal = (id) => api.delete(`/animals/${id}/`);

// ── Species ──────────────────────────────────────────────────────────────────
export const getSpecies = (params = {}) => api.get("/species/", { params });
export const createSpecies = (data) => api.post("/species/", data);
export const updateSpecies = (id, data) => api.put(`/species/${id}/`, data);
export const deleteSpecies = (id) => api.delete(`/species/${id}/`);

// ── Habitats ─────────────────────────────────────────────────────────────────
export const getHabitats = (params = {}) => api.get("/habitats/", { params });
export const createHabitat = (data) => api.post("/habitats/", data);
export const updateHabitat = (id, data) => api.put(`/habitats/${id}/`, data);
export const deleteHabitat = (id) => api.delete(`/habitats/${id}/`);

// ── Staff ─────────────────────────────────────────────────────────────────────
export const getStaff = (params = {}) => api.get("/staff/", { params });
export const createStaff = (data) => api.post("/staff/", data);
export const updateStaff = (id, data) => api.put(`/staff/${id}/`, data);
export const deleteStaff = (id) => api.delete(`/staff/${id}/`);

// ── Visitors ─────────────────────────────────────────────────────────────────
export const getVisitors = (params = {}) => api.get("/visitors/", { params });
export const createVisitor = (data) => api.post("/visitors/", data);
export const updateVisitor = (id, data) => api.put(`/visitors/${id}/`, data);
export const deleteVisitor = (id) => api.delete(`/visitors/${id}/`);

// ── Medical Records ───────────────────────────────────────────────────────────
export const getMedicalRecords = (params = {}) =>
  api.get("/medical-records/", { params });
export const createMedicalRecord = (data) =>
  api.post("/medical-records/", data);
export const updateMedicalRecord = (id, data) =>
  api.put(`/medical-records/${id}/`, data);
export const deleteMedicalRecord = (id) =>
  api.delete(`/medical-records/${id}/`);

export default api;
