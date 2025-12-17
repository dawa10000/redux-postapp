import { postSlice } from "@/pages/posts/postSlice";
import { configureStore } from "@reduxjs/toolkit";


export const store = configureStore({
    reducer:{
        [postSlice.name]: postSlice.reducer,
    }
})