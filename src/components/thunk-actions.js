import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { addProduct } from '../redux/product-slice';

export const fetchProducts = createAsyncThunk("product/fetchProducts", async (_, { dispatch }) => {
    const querySnapshot = await getDocs(collection(db, "products"));
    const products = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));

    // Dispatching action to store the products in Redux
    dispatch(addProduct(products));

    return products;
});