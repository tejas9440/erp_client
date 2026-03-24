import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    message: "",
    severity: "info", // "success", "error", "warning"
    open: false,
    source: "",       // optional: which module/project triggered it
};

const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        showNotification: (state, action) => {
            state.message = action.payload.message;
            state.severity = action.payload.severity || "info";
            state.source = action.payload.source || "";
            state.open = true;
        },
        hideNotification: (state) => {
            state.open = false;
        },
    },
});

export const { showNotification, hideNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
