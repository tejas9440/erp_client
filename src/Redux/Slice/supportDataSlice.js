// src/redux/slices/supportDataSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
	getfacultiesAction,
	getdepartmentsAction,
	getdesignationsAction,
	getshiftAction,
	getstafftypesAction,
	getTaskCategoryAction,
} from "../Action/supportDataAction";

const supportDataSlice = createSlice({
	name: "supportData",
	initialState: {
		faculties: [],
		departments: [],
		designations: [],
		shifts: [],
		staffTypes: [],
		taskCategory: [],

		loading: {
			departments: false,
			designations: false,
			shifts: false,
			staffTypes: false,
			faculties: false,
			taskCategory: false
		},
		error: {
			departments: null,
			designations: null,
			shifts: null,
			staffTypes: null,
			faculties: null,
			taskCategory: null
		},
	},
	reducers: {},
	extraReducers: (builder) => {
		const handlePending = (state, key) => {
			state.loading[key] = true;
			state.error[key] = null;
		};
		const handleFulfilled = (state, action, key) => {
			state[key] = action.payload;
			state.loading[key] = false;
		};
		const handleRejected = (state, action, key) => {
			state.loading[key] = false;
			state.error[key] = action.payload;
		};

		builder
			// Faculties
			.addCase(getfacultiesAction.pending, (s) => handlePending(s, "faculties"))
			.addCase(getfacultiesAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "faculties")
			)
			.addCase(getfacultiesAction.rejected, (s, a) =>
				handleRejected(s, a, "faculties")
			)

			// Departments
			.addCase(getdepartmentsAction.pending, (s) =>
				handlePending(s, "departments")
			)
			.addCase(getdepartmentsAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "departments")
			)
			.addCase(getdepartmentsAction.rejected, (s, a) =>
				handleRejected(s, a, "departments")
			)

			// Designations
			.addCase(getdesignationsAction.pending, (s) =>
				handlePending(s, "designations")
			)
			.addCase(getdesignationsAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "designations")
			)
			.addCase(getdesignationsAction.rejected, (s, a) =>
				handleRejected(s, a, "designations")
			)

			// Shifts
			.addCase(getshiftAction.pending, (s) => handlePending(s, "shifts"))
			.addCase(getshiftAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "shifts")
			)
			.addCase(getshiftAction.rejected, (s, a) =>
				handleRejected(s, a, "shifts")
			)

			// Staff Types
			.addCase(getstafftypesAction.pending, (s) =>
				handlePending(s, "staffTypes")
			)
			.addCase(getstafftypesAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "staffTypes")
			)
			.addCase(getstafftypesAction.rejected, (s, a) =>
				handleRejected(s, a, "staffTypes")
			)

			.addCase(getTaskCategoryAction.pending, (s) =>
				handlePending(s, "taskCategory")
			)
			.addCase(getTaskCategoryAction.fulfilled, (s, a) =>
				handleFulfilled(s, a, "taskCategory")
			)
			.addCase(getTaskCategoryAction.rejected, (s, a) =>
				handleRejected(s, a, "taskCategory")
			);
	},
});

export default supportDataSlice.reducer;
