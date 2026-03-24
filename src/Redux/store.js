import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice";
import drawerSlice from "./Slice/SidebarSlice";
import supportDataSlice from "./Slice/supportDataSlice";
import timetableSlice from "./Slice/TimetableSlice";
import taskSlice from "./Slice/taskSlice"
import projectSlice from "./Slice/projectSlice"
import noteSlice from "./Slice/noteSlice"
import singleUserSlice from "./Slice/userSlice"
import eventSlice from "./Slice/eventSlice"
import eventplannerSlice from "./Slice/eventplannerSlice"
import holidaySlice from "./Slice/holidaySlice"
import notificationReducer from "./Slice/notificationSlice"
// import { notificationMiddleware } from "./Middleware/notificationMiddleware";


export const store = configureStore({
	reducer: {
		auth: authReducer,
		drawer: drawerSlice,
		supportData: supportDataSlice,
		timetable: timetableSlice,
		task: taskSlice,
		project: projectSlice,
		notes: noteSlice,
		singleuser: singleUserSlice,
		event: eventSlice,
		planner: eventplannerSlice,
		holiday: holidaySlice,
		notification: notificationReducer,
	},
	// middleware: (getDefaultMiddleware) =>
	// 	getDefaultMiddleware().concat(notificationMiddleware),
});

