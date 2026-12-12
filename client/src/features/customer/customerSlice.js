import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  restaurant: null,
  menuItems: [],
  isLoading: true,
  error: null,
  isSubmitting: false,
  submitError: null,
  claim: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setRestaurantMenu: (state, action) => {
      state.restaurant = action.payload.restaurant;
      state.menuItems = action.payload.items;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSubmitting: (state, action) => {
      state.isSubmitting = action.payload;
    },
    setClaim: (state, action) => {
      state.claim = action.payload;
      state.submitError = null;
    },
    setSubmitError: (state, action) => {
      state.submitError = action.payload;
    },
    resetClaim: (state) => {
      state.claim = null;
      state.submitError = null;
    },
  },
});

export const {
  setLoading,
  setRestaurantMenu,
  setError,
  setSubmitting,
  setClaim,
  setSubmitError,
  resetClaim,
} = customerSlice.actions;

export default customerSlice.reducer;
