"use client";

import { configureStore, combineReducers } from "@reduxjs/toolkit";

import authSlice from "./features/auth/authSlice";
import inspectionSlice from "./features/inspection/inspectionSlice";
import serviceSlice from "./features/service/serviceSlice";
import bookingsSlice from "./features/bookings/bookingsSlice";

import storage from "redux-persist/lib/storage";

import {
  persistStore,
  persistReducer,
} from "redux-persist";


// CONFIG
const persistConfig = {
  key: "root",
  storage,
};


// REDUCERS
const rootReducer = combineReducers({
  auth: authSlice,
  inspection: inspectionSlice,
  service: serviceSlice,
  bookings: bookingsSlice,
});


// PERSISTED REDUCER
const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);


// STORE
export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});


// PERSISTOR
export const persistor = persistStore(store);


// TYPES
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;