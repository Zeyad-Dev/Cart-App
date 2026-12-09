import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import products from "../data/products.json";

// The catalog ships with the app (src/data/products.json) instead of being
// fetched from a third-party API, so the demo always has products to show.
export const fetchProducts = createAsyncThunk(
  "productsSlice/fetchProducts",
  async () => products
);
const productsSlice = createSlice({
  initialState: [],
  name: "productsSlice",
  reducers: {
    addProduct: (state, action) => {
      state.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state, action) => {
      return state;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      return action.payload;
    });
  },
});
export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;
