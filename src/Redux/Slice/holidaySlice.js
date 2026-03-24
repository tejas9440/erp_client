import { createSlice } from "@reduxjs/toolkit";
import {
    createHolidayAction,
    getHolidayAction,
    updateHolidayAction,
    deleteHolidayAction,
} from "../Action/holidayActions";

const holidaySlice = createSlice({
    name: "holiday",
    initialState: {
        holidays: [],
        loading: false,
        error: null,
    },
    extraReducers: (builder) => {
        // -------- GET HOLIDAYS --------
        builder.addCase(getHolidayAction.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(getHolidayAction.fulfilled, (state, action) => {
            state.loading = false;
            state.holidays = action.payload;
        });
        builder.addCase(getHolidayAction.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // -------- CREATE HOLIDAY --------
        builder.addCase(createHolidayAction.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createHolidayAction.fulfilled, (state, action) => {
            state.loading = false;
            state.holidays.push(action.payload); // add new holiday
        });
        builder.addCase(createHolidayAction.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // -------- UPDATE HOLIDAY --------
        builder.addCase(updateHolidayAction.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(updateHolidayAction.fulfilled, (state, action) => {
            state.loading = false;
            const index = state.holidays.findIndex((h) => h.id === action.payload.id);
            if (index !== -1) state.holidays[index] = action.payload;
        });
        builder.addCase(updateHolidayAction.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // -------- DELETE HOLIDAY --------
        builder.addCase(deleteHolidayAction.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(deleteHolidayAction.fulfilled, (state, action) => {
            state.loading = false;
            state.holidays = state.holidays.filter((h) => h.id !== action.payload.id);
        });
        builder.addCase(deleteHolidayAction.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    },
});

export default holidaySlice.reducer;
