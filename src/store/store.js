import { configureStore } from "@reduxjs/toolkit";
import authReducrer from "./slices/authSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducrer
  },
});
