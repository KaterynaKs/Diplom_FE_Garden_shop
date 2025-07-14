import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  type: null, // 'order' или 'product'
  data: null, // сюда будем передавать product если нужно
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openOrderModal: (state) => {
      state.isOpen = true;
      state.type = "order";
      state.data = null;
    },
    openProductModal: (state, action) => {
      state.isOpen = true;
      state.type = "product";
      state.data = action.payload; // product
    },
    closeModal: (state) => {
      state.isOpen = false;
      state.type = null;
      state.data = null;
    },
  },
});

export const { openOrderModal, openProductModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;
