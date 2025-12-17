
import { getTopostsFromLocal, setTopostsToLocal } from "@/local/local";
import { createSlice } from "@reduxjs/toolkit";



export const postSlice = createSlice({
    name: 'postSlice',
    initialState: {
        toposts: getTopostsFromLocal()
    },

    reducers:{
      addPost: (state, action) => {
        state.toposts.push(action.payload);
        setTopostsToLocal(state.toposts);
      },
        removeTopost: (state, action) => {
            state.toposts.splice(action.payload, 1);
            setTopostsToLocal(state.toposts);
        },
      updateTopost: (state, action) => {
        state.toposts = state.toposts.map((topost) => topost.id === action.payload.id ? action.payload : topost);
        setTopostsToLocal(state.toposts);
      },  
    }
})

export const { addPost,removeTopost,updateTopost } = postSlice.actions;