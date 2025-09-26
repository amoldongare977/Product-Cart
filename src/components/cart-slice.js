import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const arr = [...state];
            const pIndex = arr?.findIndex((p) => p?.id == action?.payload?.id);
            // If the product exists in the cart, increment the 'qty' field
            if (pIndex !== -1) {
                const prod = { ...arr[pIndex] };
                prod.qty += 1;
                arr[pIndex] = prod; // Update the existing product's qty
            } else {
                // If the product does not exist in the cart, add it with qty: 1
                const prod = { ...action.payload, qty: 1 };
                arr.push(prod);
            }

            return arr; // Return the updated cart state
        },

        removeFromCart: (state, action) => {
            const arr = [...state];
            const pIndex = arr.findIndex((p) => p?.id === action?.payload?.id);

            if (pIndex !== -1) {
                const prod = { ...arr[pIndex] };
                if (prod.qty > 1) {
                    prod.qty -= 1; // Just reduce quantity
                    arr[pIndex] = prod;
                } else {
                    arr.splice(pIndex, 1); // Remove product entirely if qty == 1
                }
            }

            return arr;
        },
        clear: () => initialState,
    },
});

export const { addToCart, removeFromCart, clear } = cartSlice.actions;

export const selectCart = (state) => state.cart; // Access cart state

export default cartSlice.reducer;