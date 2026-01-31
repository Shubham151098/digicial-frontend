import axiosInstance from "./axiosInstance";

export const getClients = () =>
  axiosInstance.get("/api/admin/clients");

export const createClient = (data) =>
  axiosInstance.post("/api/admin/clients", data);
