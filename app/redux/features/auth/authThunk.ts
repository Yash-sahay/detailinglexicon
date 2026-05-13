import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  registerUserAPI,
  loginUserAPI,
  getProfileAPI,
  getCustomersAPI,
} from "./authService";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (data: any, thunkAPI) => {
    try {
      return await registerUserAPI(data);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: any, thunkAPI) => {
    try {
      const response = await loginUserAPI(data);

      localStorage.setItem("token", response.token);

      return response;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (_, thunkAPI) => {
    try {
      return await getProfileAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getCustomers = createAsyncThunk(
  "auth/getCustomers",
  async (_, thunkAPI) => {
    try {
      return await getCustomersAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
