import { createSlice } from "@reduxjs/toolkit";

createSlice({
  name: "auth",
  initialState: {  
    isAuthenticated: false,
    user: null,
  },
    reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;    
        state.user = null;
    },
    },
});

export const { login, logout } = authSlice.actions;