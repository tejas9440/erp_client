import { createAsyncThunk } from "@reduxjs/toolkit";
import { createplannerAPI, getplannerAPI, updateplannerAPI } from "../Api/eventplannerAPI";

export const createPlannerAction = createAsyncThunk(
    "planner/create",
    async (data, { rejectWithValue, }) => {
        try {
            const response = await createplannerAPI(data);
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const getPlannerAction = createAsyncThunk(
    "planner/get",
    async (_, { rejectWithValue, }) => {
        try {
            const response = await getplannerAPI();
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


export const updatePlannerAction = createAsyncThunk(
    "planner/update",
    async ({id,data}, { rejectWithValue, }) => {
        try {
            const response = await updateplannerAPI({id,data});
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);