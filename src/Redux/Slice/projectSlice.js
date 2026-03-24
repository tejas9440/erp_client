import { createSlice } from "@reduxjs/toolkit";
import { createProject,  FilterprojectAction,  getallprojectsaction, getProjectById, updateProject } from "../Action/projectActions";

const initialState = {
  project: null,
  loading: false,
  error: null,
  success: false,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    resetProjectState: (state) => {
      state.project = null;
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Project
      .addCase(createProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
        state.success = true;
      })
      .addCase(createProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // get Project
      .addCase(getallprojectsaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getallprojectsaction.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
        state.success = true;
      })
      .addCase(getallprojectsaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


         .addCase(FilterprojectAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(FilterprojectAction.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
        state.success = true;
      })
      .addCase(FilterprojectAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })



      // Get Project
      .addCase(getProjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
      })
      .addCase(getProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Project
      .addCase(updateProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload;
        state.success = true;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetProjectState } = projectSlice.actions;

export default projectSlice.reducer;
