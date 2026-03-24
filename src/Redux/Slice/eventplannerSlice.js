import { createSlice } from "@reduxjs/toolkit";
import { createPlannerAction, getPlannerAction } from "../Action/eventplannerAction";


const eventplannerSlice = createSlice({
    name: "eventplanner",
    initialState: {
        events: null,
        loading: false,
        error: null,
    },
    reducers: {
        resetError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        // Create Event
        builder
            .addCase(createPlannerAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createPlannerAction.fulfilled, (state, action) => {
                state.loading = false;
                state.events.push(action.payload); // add new event
            })
            .addCase(createPlannerAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // Fetch Events
        builder
            .addCase(getPlannerAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPlannerAction.fulfilled, (state, action) => {
                state.loading = false;
                state.events = action.payload;
            })
            .addCase(getPlannerAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { resetError } = eventplannerSlice.actions;
export default eventplannerSlice.reducer;