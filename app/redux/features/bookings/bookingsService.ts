import api from "../../api/axios";

export const createBookingAPI = async (data: any) => {
  const response = await api.put("/bookings/create", data);
  return response.data;
};

export const getBookingsAPI = async () => {
  const response = await api.get("/bookings");
  return response.data;
};
