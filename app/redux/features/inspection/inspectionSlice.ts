import { createSlice } from "@reduxjs/toolkit";
import { getInspectionTypes } from "./inspectionThunk";

const initialState = {
  inspectionList: [],
  token: null,
  loading: false,
  error: null,
  inspectionCount: 0
};

const inspectionSlice = createSlice({
  name: "inspectionSlice",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getInspectionTypes.pending, (state) => {
        state.loading = true;
      })

      .addCase(getInspectionTypes.fulfilled, (state, action) => {
        state.inspectionList = action.payload.data
        state.inspectionCount = action.payload.count
        state.loading = false;
      })

      .addCase(getInspectionTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })
  },
});

export const {} = inspectionSlice.actions;

export default inspectionSlice.reducer;
