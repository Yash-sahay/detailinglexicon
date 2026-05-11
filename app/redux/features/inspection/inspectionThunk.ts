import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createInspectionTypeAPI,
  getInspectionTypesAPI,
} from "./inspectionService";

export const createInspectionType = createAsyncThunk(
  "inspection/createInspectionType",
  async (data: any, thunkAPI) => {
    try {
      return await createInspectionTypeAPI(data);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getInspectionTypes = createAsyncThunk(
  "inspection/getInspectionTypes",
  async (_, thunkAPI) => {
    try {
      return await getInspectionTypesAPI();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
