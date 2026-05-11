import { createAsyncThunk } from "@reduxjs/toolkit";
import { createRoleAPI, getRolesAPI } from "./roleService";

export const createRole = createAsyncThunk(
  "role/createRole",
  async (data: any, thunkAPI) => {
    try {
      return await createRoleAPI(data);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getRoles = createAsyncThunk(
  "role/getRoles",
  async (_, thunkAPI) => {
    try {
      return await getRolesAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
