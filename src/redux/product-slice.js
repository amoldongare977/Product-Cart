import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        addProduct: (state, { payload }) => {
            return payload; // Replace state with the fetched products
        },
    },
});

export const { addProduct } = productSlice.actions;
export const selectProducts = (state) => state?.product;
export default productSlice.reducer;
