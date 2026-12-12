import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import menuReducer from "../features/menu/menuSlice";
import customerReducer from "../features/customer/customerSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    menu: menuReducer,
    customer: customerReducer,
  },
});
