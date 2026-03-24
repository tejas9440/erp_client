import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} from "../Api/noteAPI";

// 1. Create Note
export const createNoteAction = createAsyncThunk(
  "note/create",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const response = await createNote(data);
      dispatch(getAllNotesAction());
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 2. Get All Notes
export const getAllNotesAction = createAsyncThunk(
  "note/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllNotes();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 3. Get Note by ID
export const getNoteByIdAction = createAsyncThunk(
  "note/getById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await getNoteById(id);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 4. Update Note
export const updateNoteAction = createAsyncThunk(
  "note/update",
  async ({ id, data }, { rejectWithValue, dispatch }) => {
    try {
      const response = await updateNote(id, data);
      dispatch(getAllNotesAction());
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 5. Delete Note
export const deleteNoteAction = createAsyncThunk(
  "note/delete",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await deleteNote(id);
      dispatch(getAllNotesAction());
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
