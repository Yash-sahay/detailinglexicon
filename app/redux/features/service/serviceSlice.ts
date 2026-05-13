import { createSlice } from "@reduxjs/toolkit";
import { getServices, getServicesAdmin } from "./serviceThunk";

const initialState = {
  token: null,
  loading: false,
  error: null,
  serviceList: [],
  serviceAdminList: [],
  serviceCount: 0
};

const serviceSlice = createSlice({
  name: "serviceSlice",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getServices.pending, (state) => {
        state.loading = true;
      })

      .addCase(getServices.fulfilled, (state, action) => {
        state.loading = false;
        state.serviceList = action.payload.data
        state.serviceCount = action.payload.count
      })

      .addCase(getServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })
      // GET SERVICES FOR ADMIN
    builder
      .addCase(getServicesAdmin.pending, (state) => {
        state.loading = true;
      })

      .addCase(getServicesAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.serviceAdminList = action.payload.data
        state.serviceCount = action.payload.count
      })

      .addCase(getServicesAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })
  },
});

export const {} = serviceSlice.actions;

export default serviceSlice.reducer;
