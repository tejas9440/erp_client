import { createAsyncThunk } from "@reduxjs/toolkit";
import { addadressAPI, adddocumentAPI, createsalaryAPI, createuserAPI, deletedocumentsAPI, getdocumentsAPI, getprofileAPI, getsalaryAPI, getsingleuserAPI, getusersloadAPI, updatesalaryAPI, updateuserAPI } from "../Api/userAPI";

export const createuserfn = createAsyncThunk(
    "usre/create",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await createuserAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "user created");
        }
    }
);

export const updateuserAction = createAsyncThunk(
    "usre/update",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await updateuserAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "user created");
        }
    }
);

export const getsingleuserAction = createAsyncThunk(
    "usre/get",
    async (id, { rejectWithValue }) => {
        try {
            const data = await getsingleuserAPI(id);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "user fetched");
        }
    }
);


export const addaddressAction = createAsyncThunk(
    "usre/adressscreate",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await addadressAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "address created");
        }
    }
);

export const addsalaryAction = createAsyncThunk(
    "usre/addsalary",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await createsalaryAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "salary created");
        }
    }
);


export const getsalaryAction = createAsyncThunk(
    "usre/getsalary",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await getsalaryAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "salary created");
        }
    }
);


export const updatesalaryAction = createAsyncThunk(
    "usre/updateaddsalary",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await updatesalaryAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "salary created");
        }
    }
);

export const adddocumentAction = createAsyncThunk(
    "usre/adddocs",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await adddocumentAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "document created");
        }
    }
);

export const getdocumentsyAction = createAsyncThunk(
    "usre/updateaddsalary",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await getdocumentsAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "salary created");
        }
    }
);

export const getprofileAction = createAsyncThunk(
    "usre/updateaddsalary",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await getprofileAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "profile fetched");
        }
    }
);


export const deletedocumentsyAction = createAsyncThunk(
    "usre/deletedocs",
    async (id, { rejectWithValue }) => {
        try {
            const data = await deletedocumentsAPI(id);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "document deleted");
        }
    }
);

export const getusersloadAction = createAsyncThunk(
    "user/load",
    async ({ id, month, year }, { rejectWithValue }) => {
        try {
            if (!id) throw new Error("Faculty ID is required");

            const data = await getusersloadAPI(id, month, year);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || err.message || "Failed to fetch timetable");
        }
    }
);
