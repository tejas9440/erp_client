import { createSlice } from "@reduxjs/toolkit";
import {
  createTask,
  getMyTasks,
  startTask,
  holdTask,
  resumeTask,
  completeTask,
  reassignTask,
  mygivenTaskAction,
  TaskHistoryAction,
  alltasksforadminACTION,
  getcommentAction,
  getadminfilterAction,
  getmyfilterAction,
  getmygivenfilterAction,
} from "../Action/taskActions";

const initialState = {
  loading: false,
  tasks: {}, // { OPEN: [], IN_PROGRESS: [], etc. }
  history: {},
  error: null,
  successMessage: null,
  Comments: null
};

// 🔁 Helper to move task between groups (insert at beginning)
const moveTaskToStatus = (state, userTaskId, newStatus) => {
  let foundTask = null;

  // Find and remove task from current group
  for (const status in state.tasks) {
    const index = state.tasks[status].findIndex((task) => task.userTaskId === userTaskId);
    if (index !== -1) {
      foundTask = state.tasks[status][index];
      state.tasks[status].splice(index, 1);
      break;
    }
  }

  // Insert into new group at the beginning
  if (foundTask) {
    foundTask.userTaskStatus = newStatus;
    state.tasks[newStatus] = [foundTask, ...(state.tasks[newStatus] || [])];
  }
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    clearTaskMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
    cleattasks: (state) => {
      state.tasks = {}
    }
  },
  extraReducers: (builder) => {
    // ✅ Get My Tasks
    builder
      .addCase(getMyTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(getMyTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });


    builder
      .addCase(getadminfilterAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getadminfilterAction.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(getadminfilterAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });


    builder
      .addCase(getmyfilterAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getmyfilterAction.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(getmyfilterAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });


    builder
      .addCase(getmygivenfilterAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getmygivenfilterAction.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(getmygivenfilterAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });



    builder
      .addCase(getcommentAction.fulfilled, (state, action) => {
        state.Comments = action.payload
      })


    // ✅ Get My Tasks History
    builder
      .addCase(TaskHistoryAction.pending, (state) => {
        state.error = null;
      })
      .addCase(TaskHistoryAction.fulfilled, (state, action) => {

        state.history = action.payload || {};
        state.successMessage = "Tasks History loaded successfully";
      })
      .addCase(TaskHistoryAction.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });


    //my given tasks
    builder
      .addCase(mygivenTaskAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(mygivenTaskAction.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(mygivenTaskAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });



    //all tasks for admin
    builder
      .addCase(alltasksforadminACTION.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(alltasksforadminACTION.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data || {};
        state.successMessage = "Tasks loaded successfully";
      })
      .addCase(alltasksforadminACTION.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });






    // ✅ Status-changing task actions
    builder
      .addCase(startTask.fulfilled, (state, action) => {
        state.loading = false;
        moveTaskToStatus(state, action.meta.arg, "IN_PROGRESS");
        state.successMessage = "Task started successfully";
      })
      .addCase(holdTask.fulfilled, (state, action) => {
        state.loading = false;
        moveTaskToStatus(state, action.meta.arg.userTaskId, "HOLD");
        state.successMessage = "Task put on hold";
      })
      .addCase(resumeTask.fulfilled, (state, action) => {
        state.loading = false;
        moveTaskToStatus(state, action.meta.arg, "IN_PROGRESS");
        state.successMessage = "Task resumed";
      })
      .addCase(completeTask.fulfilled, (state, action) => {
        state.loading = false;
        moveTaskToStatus(state, action.meta.arg, "COMPLETED");
        state.successMessage = "Task completed";
      }).addCase(reassignTask.fulfilled, (state, action) => {
        state.successMessage = 'Task reassigned successfully';
        state.loading = false;
        moveTaskToStatus(state, action.meta.arg.id, "REASSIGNED");

      });


    // ✅ Pending / rejected handling
    [startTask, holdTask, resumeTask, completeTask, createTask].forEach((actionThunk) => {
      builder
        .addCase(actionThunk.pending, (state) => {
          state.loading = true;
          state.error = null;
          state.successMessage = null;
        })
        .addCase(actionThunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || action.error.message;
        });
    });
  },
});

export const { clearTaskMessages, cleattasks } = taskSlice.actions;
export default taskSlice.reducer;

