import api from "../../../redux/api/axios";

export const createInspectionTypeAPI = async (data: any) => {
  const response = await api.post("/inspection-types", data);
  return response.data;
};

export const getInspectionTypesAPI = async () => {
  const response = await api.get("/vehicle-inspections");
  return response.data;
};
