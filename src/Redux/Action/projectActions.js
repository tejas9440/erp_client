import { createAsyncThunk } from "@reduxjs/toolkit";
import { createeventtAPI, createprojectAPI, filterProject, getallevents, getallprojects, getboth, geteventbyid, getprojectbyid, updateeventtAPI, updateproject } from "../Api/projectAPI";


export const createProject = createAsyncThunk(
  "project/createProject",
  async (projectData, { rejectWithValue }) => {
    try {
      const response = await createprojectAPI(projectData);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getProjectById = createAsyncThunk(
  "project/getProjectById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await getprojectbyid(id);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const updateProject = createAsyncThunk(
  "project/updateProject",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await updateproject(id, updatedData);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const getallprojectsaction = createAsyncThunk(
  "project/getall",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getallprojects();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);



export const FilterprojectAction = createAsyncThunk(
  "project/filter",
  async (query, { rejectWithValue }) => {
    try {
      const response = await filterProject(query);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const createEventAction = createAsyncThunk(
  "project/createevent",
  async (event, { rejectWithValue }) => {
    try {
      const response = await createeventtAPI(event);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const getalleventsAction = createAsyncThunk(
  "project/getallevents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getallevents();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getEventByIdAction = createAsyncThunk(
  "project/geteventById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await geteventbyid(id);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const updateeventAction = createAsyncThunk(
  "project/updateevent",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await updateeventtAPI(id, updatedData);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const getbothAction = createAsyncThunk(
  "project/getboth",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getboth();
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);