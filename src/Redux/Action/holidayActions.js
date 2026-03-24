import { createAsyncThunk } from "@reduxjs/toolkit";
import { createHolidayAPI, deleteHolidayAPI, getHolidayAPI, updateHolidayAPI } from "../Api/holiday.API";


export const createHolidayAction = createAsyncThunk("holiday/create",
    async (data, { rejectWithValue }) => {

        try {

            const response = await createHolidayAPI(data)
            return response.data
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);

        }
    })


export const getHolidayAction = createAsyncThunk("holiday/get",
    async (_, { rejectWithValue }) => {

        try {

            const response = await getHolidayAPI()
            return response.data
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);

        }
    })



export const updateHolidayAction = createAsyncThunk("holiday/update",
    async ({ id, payload }, { rejectWithValue }) => {

        try {

            const response = await updateHolidayAPI({ id, payload })
            return response.data
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);

        }
    })



export const deleteHolidayAction = createAsyncThunk("holiday/delete",
    async (id, { rejectWithValue }) => {

        try {

            const response = await deleteHolidayAPI(id)
            return response.data
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);

        }
    })