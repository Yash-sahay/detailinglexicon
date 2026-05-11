import api from "../../../redux/api/axios";

export const createRoleAPI = async (data: any) => {
  const response = await api.post("/auth/roles", data);
  return response.data;
};

export const getRolesAPI = async () => {
  const response = await api.get("/auth/roles");
  return response.data;
};
