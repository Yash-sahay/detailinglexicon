import api from "../../../redux/api/axios";

export const createServiceAPI = async (data: any) => {
  const response = await api.post("/services", data);
  return response.data;
};

export const getServicesAPI = async () => {
  const response = await api.get("/services");
  return response.data;
};

export const getServicesAdminAPI = async () => {
  const response = await api.get("/services/services-admin");
  return response.data;
};
