import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, getProfile, getCustomers } from "./authThunk";

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  customers: []
};

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");

      state.user = null;
      state.token = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })

      builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })

      builder
      .addCase(getCustomers.pending, (state) => {
        state.loading = true;
      })

      .addCase(getCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action?.payload?.data || {};
      })

      .addCase(getCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })

      // .addCase(getProfile.fulfilled, (state, action) => {
      //   state.user = action.payload;
      // });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
