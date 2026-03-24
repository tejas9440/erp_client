import { createAsyncThunk } from "@reduxjs/toolkit";
import { getprofileApi, loginApi } from "../Api/authAPI";

export const loginUser = createAsyncThunk(
	"auth/loginUser",
	async (credentials,{rejectWithValue}) => {
		try {
			const data = await loginApi(credentials);
			return data;
		} catch (err) {
			return rejectWithValue(err?.response?.data?.message || "Login failed");
		}
	}
);

export const getProfile = createAsyncThunk(
	"auth/getProfile",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getprofileApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch profile"
			);
		}
	}
);
