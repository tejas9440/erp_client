import { createAsyncThunk } from "@reduxjs/toolkit";
import {
	createstafftypeAPI,
	deletestafftypeAPI,
	getcategoryApi,
	getdepartmentsApi,
	getdesignationsApi,
	getfacultiesApi,
	getshiftsApi,
	getstafftypesApi,
	updatestafftypeAPI,
} from "../Api/supportDataAPI";

export const getfacultiesAction = createAsyncThunk(
	"supportdata/faculties",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getfacultiesApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch profile"
			);
		}
	}
);

export const getdepartmentsAction = createAsyncThunk(
	"supportdata/departments",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getdepartmentsApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch departments"
			);
		}
	}
);

export const getdesignationsAction = createAsyncThunk(
	"supportdata/designations",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getdesignationsApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch designations"
			);
		}
	}
);

export const getstafftypesAction = createAsyncThunk(
	"supportdata/stafftype",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getstafftypesApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch stafftype"
			);
		}
	}
);

export const getshiftAction = createAsyncThunk(
	"supportdata/shift",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getshiftsApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch shift"
			);
		}
	}
);

export const getTaskCategoryAction = createAsyncThunk(
	"supportdata/taskcategory",
	async (_, { rejectWithValue }) => {
		try {
			const data = await getcategoryApi();
			return data;
		} catch (err) {
			return rejectWithValue(
				err?.response?.data?.message || "Failed to fetch category"
			);
		}
	}
);

export const createstafftypeAction = createAsyncThunk("supportdata/createstafftype", async (payload, { rejectWithValue }) => {
	try {
		const data = await createstafftypeAPI(payload)
		return data

	} catch (err) {
		return rejectWithValue(
			err?.response?.data?.message || "Failed to create staff type"
		);
	}
})

export const updatestafftypeAction = createAsyncThunk("supportdata/updatestafftype", async (payload, { rejectWithValue }) => {
	try {
		const data = await updatestafftypeAPI(payload)
		return data

	} catch (err) {
		return rejectWithValue(
			err?.response?.data?.message || "Failed to create staff type"
		);
	}
})
export const deletestafftypeAction = createAsyncThunk("supportdata/deletestafftype", async (payload, { rejectWithValue }) => {
	try {

		const data = await deletestafftypeAPI(payload)
		return data
	} catch (err) {
		return rejectWithValue(
			err?.response?.data?.message || "Failed to create staff type"
		);
	}
})