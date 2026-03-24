import { createAsyncThunk } from "@reduxjs/toolkit";
import { addcomment, completetaskAPI, createtaskAPI, getadminfilter, getalltaskforadminAPI, getcomment, gethistoryAPI, getmygiventaskAPI, getmytasksAPI, gettaskAPI, holdtaskAPI, myfilter, mygivenfilter, reassigntaskAPI, reopentask, reopentaskfromoverdue, resumetaskAPI, starttaskAPI, updatetaskAPI } from "../Api/taskAPI";

export const createTask = createAsyncThunk(
    "task/create",
    async (payload, { rejectWithValue }) => {
        console.log(payload, "payload in thunk");
        try {
            const data = await createtaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task creation failed");
        }
    }
);

export const updateTask = createAsyncThunk(
    "task/create",
    async (payload, { rejectWithValue }) => {
        console.log(payload, "payload in thunk");
        try {
            const data = await updatetaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task creation failed");
        }
    }
);



export const gettaskbyid = createAsyncThunk(
    "task/getbyid",
    async (id, { rejectWithValue }) => {
        console.log(id, "payload in thunk");
        try {
            const data = await gettaskAPI(id);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);

export const getMyTasks = createAsyncThunk(
    "task/get",
    async (_, { rejectWithValue }) => {
        try {
            const data = await getmytasksAPI();
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);

export const startTask = createAsyncThunk(
    "task/start",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await starttaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);


export const holdTask = createAsyncThunk(
    "task/hold",
    async (payload, { rejectWithValue }) => {
        try {

            console.log(payload, "pppppppppp");
            const data = await holdtaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);




export const resumeTask = createAsyncThunk(
    "task/resume",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await resumetaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);

export const completeTask = createAsyncThunk(
    "task/complete",
    async (payload, { rejectWithValue }) => {
        try {
            const data = await completetaskAPI(payload);
            return data;
        } catch (err) {
            return rejectWithValue(err?.response?.data?.message || "task fetched failed");
        }
    }
);



export const reassignTask = createAsyncThunk(
    'task/reassignTask',
    async ({ userTaskId, newUsers }, { rejectWithValue, dispatch }) => {
        try {
            const data = await reassigntaskAPI(userTaskId, newUsers);
            dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const mygivenTaskAction = createAsyncThunk(
    'task/mygiventasks',
    async (_, { rejectWithValue, }) => {
        try {
            const data = await getmygiventaskAPI();
            // dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);


export const TaskHistoryAction = createAsyncThunk(
    'task/history',
    async (payload, { rejectWithValue, }) => {
        try {
            const data = await gethistoryAPI(payload?.id, payload?.userid);
            // dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const alltasksforadminACTION = createAsyncThunk(
    'task/alltasks',
    async (_, { rejectWithValue, }) => {
        try {
            const data = await getalltaskforadminAPI();
            // dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);


export const addcommentAction = createAsyncThunk(
    'task/addcomment',
    async (payload, { rejectWithValue, }) => {
        try {
            const data = await addcomment(payload);
            // dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);


export const getcommentAction = createAsyncThunk(
    'task/getcomment',
    async (payload, { rejectWithValue, }) => {
        try {
            const data = await getcomment(payload);
            // dispatch(getMyTasks())
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const getadminfilterAction = createAsyncThunk(
    'task/adminfilter',
    async (queryString, { rejectWithValue }) => {
        try {
            const data = await getadminfilter(queryString); // Pass the query string
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const getmyfilterAction = createAsyncThunk(
    'task/myfilter',
    async (queryString, { rejectWithValue }) => {
        try {
            const data = await myfilter(queryString); // Pass the query string
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const getmygivenfilterAction = createAsyncThunk(
    'task/mygivenfilter',
    async (queryString, { rejectWithValue }) => {
        try {
            const data = await mygivenfilter(queryString); // Pass the query string
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);


export const reopentaskAction = createAsyncThunk(
    'task/reopen',
    async ({ task, fromadmin }, { rejectWithValue, dispatch }) => {
        try {
            const data = await reopentask(task?.userTaskId); // Pass the query string
            if(fromadmin === "no"){
                dispatch(getMyTasks())
                return data
            }
            if (fromadmin) {
                dispatch(alltasksforadminACTION())

            }
            else {
                dispatch(mygivenTaskAction())
            }
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);



export const reopenoverduetaskAction = createAsyncThunk(
    'task/reopenfromoverdue',
    async (payload, { rejectWithValue, dispatch }) => {
        try {
            const data = await reopentaskfromoverdue(payload); // Pass the query string
            if(payload?.fromadmin === "no"){
                dispatch(getMyTasks())
                return data
            }
            if (payload?.fromadmin) {
                dispatch(alltasksforadminACTION())

            }
            else {
                dispatch(mygivenTaskAction())
            }
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);