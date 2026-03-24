// src/redux/slices/singleUserSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getsingleuserAction } from "../Action/userActions";



const singleUserSlice = createSlice({
  name: "singleUser",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getsingleuserAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getsingleuserAction.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload?.data;
      })
      .addCase(getsingleuserAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { clearUser } = singleUserSlice.actions;
export default singleUserSlice.reducer;
