import api from "../../../redux/api/axios";

export const registerUserAPI = async (data: any) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const loginUserAPI = async (data: any) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const getProfileAPI = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

export const getCustomersAPI = async () => {
  const response = await api.get("/auth/get_customers");
  return response.data;
};
