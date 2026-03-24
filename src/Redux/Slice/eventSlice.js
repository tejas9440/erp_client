import { createSlice } from "@reduxjs/toolkit";
import { getalleventsAction, getbothAction, getEventByIdAction, } from "../Action/projectActions";

const initialState = {
    event: null,
    events: null,
    loading: false,
    error: null,
    success: false,
    alldata: null
};

const eventSlice = createSlice({
    name: "project",
    initialState,
    reducers: {
        resetEventState: (state) => {
            state.events = null;
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder



            // get Project
            .addCase(getalleventsAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getalleventsAction.fulfilled, (state, action) => {
                state.loading = false;
                state.events = action.payload;
                state.success = true;
            })
            .addCase(getalleventsAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })



            .addCase(getbothAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getbothAction.fulfilled, (state, action) => {
                state.loading = false;
                state.alldata = action.payload;
                state.success = true;
            })
            .addCase(getbothAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // set Project
            .addCase(getEventByIdAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getEventByIdAction.fulfilled, (state, action) => {
                state.loading = false;
                state.event = action.payload;
                state.success = true;
            })
            .addCase(getEventByIdAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


    },
});

export const { resetEventState } = eventSlice.actions;

export default eventSlice.reducer;
