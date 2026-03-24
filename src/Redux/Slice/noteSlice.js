import { createSlice } from "@reduxjs/toolkit";
import {
  createNoteAction,
  getAllNotesAction,
  updateNoteAction,
  deleteNoteAction,
} from "../Action/noteActions";

const initialState = {
  note: null,
  notes: [],
  loading: false,
  error: null,
  success: false,
};

const noteSlice = createSlice({
  name: "note",
  initialState,
  reducers: {
    resetNoteState: (state) => {
      state.note = null;
      state.notes = [];
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder

      // 1. Create Note
      .addCase(createNoteAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createNoteAction.fulfilled, (state, action) => {
        state.loading = false;
        state.note = action.payload;
        state.notes.push(action.payload);
        state.success = true;
      })
      .addCase(createNoteAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // 2. Get All Notes
      .addCase(getAllNotesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(getAllNotesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = action.payload;
        state.success = true;
      })
      .addCase(getAllNotesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })



      // 4. Update Note
      .addCase(updateNoteAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateNoteAction.fulfilled, (state, action) => {
        state.loading = false;
        state.note = action.payload;
        state.success = true;


      })
      .addCase(updateNoteAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // 5. Delete Note
      .addCase(deleteNoteAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(deleteNoteAction.fulfilled, (state,) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(deleteNoteAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { resetNoteState } = noteSlice.actions;

export default noteSlice.reducer;
