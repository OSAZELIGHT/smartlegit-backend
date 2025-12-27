import api from "./auth";

export const getUsers = () => api.get("/api/admin/users");
export const getWorkers = () => api.get("/api/admin/workers");
export const getWorker = (id) => api.get(`/api/admin/workers/${id}`);

export const approveWorker = (id) =>
  api.put(`/api/admin/workers/${id}/approve`);

export const suspendWorker = (id) =>
  api.put(`/api/admin/workers/${id}/suspend`);

export const activateWorker = (id) =>
  api.put(`/api/admin/workers/${id}/activate`);
