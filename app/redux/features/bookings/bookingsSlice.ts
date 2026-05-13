import { createSlice } from "@reduxjs/toolkit";
import { createBooking, getBooking } from "./bookingsThunk";

const initialState = {
  bookingsList: [],
  token: null,
  loading: false,
  error: null,
  bookingsCount: 0,

  bookingFormData: {
    customer_name: "",
    phone_number: "",
    email_address: "",
    lead_source: "",

    vehicle_brand: "",
    vehicle_model: "",
    vehicle_number: "",
    service_type_id: "",

    inspection_notes: "",
    inspection_list: [],
  },
};

const bookingsSlice = createSlice({
  name: "bookingsSlice",
  initialState,

  reducers: {

    updateBookingForm: (state, action) => {
      state.bookingFormData = {
        ...state.bookingFormData,
        ...action.payload,
      };
    },

    clearBookingForm: (state) => {
      state.bookingFormData = initialState.bookingFormData;
    },

  },

  extraReducers: (builder) => {

    // GET BOOKINGS
    builder
      .addCase(getBooking.pending, (state) => {
        state.loading = true;
      })

      .addCase(getBooking.fulfilled, (state, action) => {
        state.bookingsList = action.payload.data;
        state.bookingsCount = action.payload.count;
        state.loading = false;
      })

      .addCase(getBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      });

    // CREATE BOOKING
    builder
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
      })

      .addCase(createBooking.fulfilled, (state: any, action: any) => {
        state.loading = false;

        // clear form after success
        state.bookingFormData = initialState.bookingFormData;

        // optional
        // state.bookingsList.unshift(action.payload.data);
      })

      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      });
  },
});

export const {
  updateBookingForm,
  clearBookingForm,
} = bookingsSlice.actions;

export default bookingsSlice.reducer;