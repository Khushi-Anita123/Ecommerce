import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",

    initialState: [],

    reducers: {

        addToCart: (state, action) => {

            const product = state.find(
                item => item.id === action.payload.id
            );

            if (product) {
                product.quantity++;
            }
            else {
                state.push({
                    ...action.payload,
                    quantity: 1
                });
            }
        },

        increaseQuantity: (state, action) => {
            const product = state.find(
                item => item.id === action.payload
            );

            if (product) {
                product.quantity++;
            }
        },

        decreaseQuantity: (state, action) => {
            const product = state.find(
                item => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity--;
            }
        },

        removeFromCart: (state, action) => {
            return state.filter(
                item => item.id !== action.payload
            );
        }
    }
});

export const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
} = cartSlice.actions;

export default cartSlice.reducer;