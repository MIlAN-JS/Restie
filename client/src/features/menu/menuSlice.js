import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  selectedItem: null,
  qrCode: null,
  menuUrl: null,
  isLoading: false,
  error: null,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setItems: (state, action) => {
      state.items = action.payload;
      state.error = null;
    },
    setSelectedItem: (state, action) => {
      state.selectedItem = action.payload;
    },
    addItem: (state, action) => {
      state.items.push(action.payload);
      state.error = null;
    },
    updateItem: (state, action) => {
      const index = state.items.findIndex(
        (item) => item._id === action.payload._id
      );
      if (index !== -1) state.items[index] = action.payload;
      if (state.selectedItem?._id === action.payload._id) {
        state.selectedItem = action.payload;
      }
      state.error = null;
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
      if (state.selectedItem?._id === action.payload) {
        state.selectedItem = null;
      }
      state.error = null;
    },
    setQrCode: (state, action) => {
      state.qrCode = action.payload.qrCode;
      state.menuUrl = action.payload.menuUrl;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setItems,
  setSelectedItem,
  addItem,
  updateItem,
  removeItem,
  setQrCode,
  setError,
  clearError,
} = menuSlice.actions;

export default menuSlice.reducer;
