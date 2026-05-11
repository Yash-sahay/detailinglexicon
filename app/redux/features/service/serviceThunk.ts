import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createServiceAPI,
  getServicesAPI,
} from "./serviceService";

export const createService = createAsyncThunk(
  "service/createService",
  async (data: any, thunkAPI) => {
    try {
      return await createServiceAPI(data);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getServices = createAsyncThunk(
  "service/getServices",
  async (_, thunkAPI) => {
    try {
      return await getServicesAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
