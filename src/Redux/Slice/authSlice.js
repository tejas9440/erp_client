// src/Redux/Slice/authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getProfile, loginUser } from "../Action/authActions";

// Get token from localStorage during app initialization
const tokenFromStorage = localStorage.getItem("token");

const authSlice = createSlice({
	name: "auth",
	initialState: {
		user: null,
		token: tokenFromStorage || null,
		role: null,
		loading: false,
		error: null,
	},
	reducers: {
		logout: (state) => {
			state.user = null;
			state.token = null;
			state.role = null;
			state.error = null;
			localStorage.removeItem("token");
		},
	},
	extraReducers: (builder) => {
		builder
			// === LOGIN ===
			.addCase(loginUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.loading = false;
				state.token = action.payload.token;
				state.user = action.payload.user;
				state.role = action.payload.user.role;
				localStorage.setItem("token", action.payload.token);
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			// === PROFILE ===
			.addCase(getProfile.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getProfile.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload.data;
				state.role = action.payload.data.role;
			})
			.addCase(getProfile.rejected, (state, action) => {
				state.loading = false;
				state.user = null;
				state.role = null;
				state.error = action.payload;
				state.token = null;
				localStorage.removeItem("token");
			});
	},
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
