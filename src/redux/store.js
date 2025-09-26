import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./product-slice";
import cartReducer from "../components/cart-slice";

export const store = configureStore({
    reducer: {
        product: productReducer,
        cart: cartReducer,
    },
});
