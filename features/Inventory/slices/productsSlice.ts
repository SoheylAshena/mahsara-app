import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductsDataType } from "@/types";

interface ProductsState {
  data: ProductsDataType[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  data: [],
  loading: true,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProductsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProductsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setProductsData: (state, action: PayloadAction<ProductsDataType>) => {
      state.data = action.payload;
    },
    addProduct: (state, action: PayloadAction<ProductsDataType[0]>) => {
      state.data.push(action.payload);
    },
    updateProduct: (state, action: PayloadAction<ProductsDataType[0]>) => {
      const index = state.data.findIndex((product) => product.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.data = state.data.filter((product) => product.id !== action.payload);
    },
  },
});

export const {
  setProductsLoading,
  setProductsError,
  setProductsData,
  addProduct,
  updateProduct,
  deleteProduct,
} = productsSlice.actions;

export const productsReducer = productsSlice.reducer;
