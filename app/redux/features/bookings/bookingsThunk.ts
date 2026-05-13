import { createAsyncThunk } from "@reduxjs/toolkit";
import { createBookingAPI, getBookingsAPI } from "./bookingsService";

export const createBooking = createAsyncThunk(
  "bookings/createBooking",
  async (data: any, thunkAPI) => {
    try {
      return await createBookingAPI(data);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getBooking = createAsyncThunk(
  "bookings/getBooking",
  async (_, thunkAPI) => {
    try {
      return await getBookingsAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
