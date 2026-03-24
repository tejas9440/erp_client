import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axiosInstance";

// BASE URL
const BASE_URL = "timetable";

// ────────────────────────
// Async Thunks
// ────────────────────────

// Fetch All Timetable Entries
export const fetchTimetable = createAsyncThunk(
	"timetable/fetchAll",
	async (_, { rejectWithValue }) => {
		try {
			const res = await axiosInstance.get(BASE_URL);
			return res.data.data; // Only return the array
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

// Create Slot
export const createTimetableSlot = createAsyncThunk(
	"timetable/create",
	async (payload, { rejectWithValue }) => {
		try {
			const res = await axiosInstance.post(BASE_URL, payload);
			return res.data.data; // Return the created object
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

// Update Slot
export const updateTimetableSlot = createAsyncThunk(
	"timetable/update",
	async ({ id, ...data }, { rejectWithValue }) => {
		try {
			const res = await axiosInstance.put(`${BASE_URL}/${id}`, data);
			return res.data.data; // Return the updated object
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

// Delete Slot
export const deleteTimetableSlot = createAsyncThunk(
	"timetable/delete",
	async (id, { rejectWithValue }) => {
		try {
			await axiosInstance.delete(`${BASE_URL}/${id}`);
			return id; // Return deleted ID
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || err.message);
		}
	}
);

// ────────────────────────
// Initial State
// ────────────────────────

const initialState = {
	data: [],

	loading: false,
	error: null,

	createLoading: false,
	updateLoading: false,
	deleteLoading: false,
};

// ────────────────────────
// Slice
// ────────────────────────

const timetableSlice = createSlice({
	name: "timetable",
	initialState,
	reducers: {
		clearTimetableState: (state) => {
			state.data = [];
			state.loading = false;
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder

			// ───────── Fetch ─────────
			.addCase(fetchTimetable.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchTimetable.fulfilled, (state, action) => {
				state.loading = false;
				state.data = action.payload;
			})
			.addCase(fetchTimetable.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			// ───────── Create ─────────
			.addCase(createTimetableSlot.pending, (state) => {
				state.createLoading = true;
				state.error = null;
			})
			.addCase(createTimetableSlot.fulfilled, (state, action) => {
				state.createLoading = false;
				state.data.push(action.payload);
			})
			.addCase(createTimetableSlot.rejected, (state, action) => {
				state.createLoading = false;
				state.error = action.payload;
			})

			// ───────── Update ─────────
			.addCase(updateTimetableSlot.pending, (state) => {
				state.updateLoading = true;
				state.error = null;
			})
			.addCase(updateTimetableSlot.fulfilled, (state, action) => {
				state.updateLoading = false;
				const index = state.data.findIndex((item) => item.id === action.payload.id);
				if (index !== -1) {
					state.data[index] = action.payload;
				}
			})
			.addCase(updateTimetableSlot.rejected, (state, action) => {
				state.updateLoading = false;
				state.error = action.payload;
			})

			// ───────── Delete ─────────
			.addCase(deleteTimetableSlot.pending, (state) => {
				state.deleteLoading = true;
				state.error = null;
			})
			.addCase(deleteTimetableSlot.fulfilled, (state, action) => {
				state.deleteLoading = false;
				state.data = state.data.filter((item) => item.id !== action.payload);
			})
			.addCase(deleteTimetableSlot.rejected, (state, action) => {
				state.deleteLoading = false;
				state.error = action.payload;
			});
	},
});

export const { clearTimetableState } = timetableSlice.actions;
export default timetableSlice.reducer;
