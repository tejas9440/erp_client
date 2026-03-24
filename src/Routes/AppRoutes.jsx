import { Routes, Route } from "react-router-dom";

import { lazy } from "react";
import ProjectFormPage from "../Pages/User/Addproject";
import ProjectCardsPage from "../Pages/User/ProjectCardsPage";
import Shownotes from "../Pages/NotesPage";
import CreateNotesPage from "../Pages/User/CreateNotesPage";
import ShowUser from "../Pages/Admin/ShowUser";
import AddAddress from "../Pages/Admin/Address";
import AddSalaryForm from "../Pages/Admin/Salary";
import UserDocumentsPage from "../Pages/Admin/UserDocumentsPage";
import CreateEventsPage from "../Pages/User/CreateEventsPage";
import EventsListPage from "../Pages/User/EventsListPage";
import StaffType from "../Pages/Admin/StaffType";
import CreateEventPlannerPage from "../Pages/User/CreateEventPlannerPage";
import ShowPlanner from "../Pages/User/ShowPlanner";
import ShowHolidaysPage from "../Pages/User/ShowHolidaysPage";
import CreateHolidayPage from "../Pages/User/CreateHolidayPage";
import UserLoad from "../Pages/Admin/UserLoad";

// Public
const LoginPage = lazy(() => import("../Pages/LoginPage"));

// Admin
const AdminDashboard = lazy(() => import("../Pages/Admin/Dashboard"));
const CreateUserForm = lazy(() => import("../Pages/Admin/CreateUser"));

// User
const UserDashboard = lazy(() => import("../Pages/User/Dashboard"));
const TimetablePage = lazy(() => import("../Pages/User/TimetablePage"));
const AddTaskPage = lazy(() => import("../Pages/User/AddtaskPage"));
const ShowtaskPage = lazy(() => import("../Pages/User/ShowtaskPage"));
const ProfilePage = lazy(() => import("../Pages/User/ProfilePage.jsx"));

// Components

const Layout = lazy(() => import("../Layout"));
const PublicRoutes = lazy(() => import("../Components/RedirectIfLoggedIn/RedirectIfLoggedIn"));
const ProtectedRoute = lazy(() => import("../Components/ProtectedRoute/ProtectedRoute"));



const AppRoutes = () => {
	return (
		<Routes>

			<Route
				path='/login'
				element={
					<PublicRoutes>
						<LoginPage />
					</PublicRoutes>
				}
			/>


			<Route
				path='/'
				element={
					<ProtectedRoute roles={["admin", "user"]}>
						<Layout />
					</ProtectedRoute>
				}
			>

				<Route index element={<UserDashboard />} />
				<Route path='timetable' element={<TimetablePage />} />
				<Route path='profile' element={<ProfilePage />} />
				<Route path='settings' element={<h1>Settings Page</h1>} />
				<Route path='tasks' element={<ShowtaskPage></ShowtaskPage>} />
				<Route path='addtask' element={<AddTaskPage />} />
				<Route path='addproject' element={<ProjectFormPage />} />

				<Route path='project' element={<ProjectCardsPage />} />
				<Route path='createnote' element={<CreateNotesPage />} />

				<Route path='notes' element={<Shownotes></Shownotes>} />
				<Route path='event' element={<CreateEventsPage></CreateEventsPage>} />
				<Route path='eventplanner/create' element={<CreateEventPlannerPage></CreateEventPlannerPage>} />
				<Route path='eventplanner' element={<ShowPlanner></ShowPlanner>} />


				<Route path='allevents' element={<EventsListPage></EventsListPage>} />
				<Route path='load' element={<UserLoad></UserLoad>} />



				<Route path='holidays' element={<ShowHolidaysPage></ShowHolidaysPage>} />
				<Route path='holidays/create' element={<CreateHolidayPage></CreateHolidayPage>} />






				<Route path='setting/:type' element={
					<ProtectedRoute roles={["admin"]}>
						<StaffType></StaffType>
					</ProtectedRoute>
				} />
				<Route path='messages/unread' element={<h1>Unread Mail</h1>} />

				<Route
					path='admin'
					element={
						<ProtectedRoute roles={["admin"]}>
							<AdminDashboard />
						</ProtectedRoute>
					}
				/>
				<Route
					path='notifications'
					element={
						<ProtectedRoute roles={["admin"]}>
							<h1> notifications</h1>
						</ProtectedRoute>
					}
				/>
				<Route
					path='admin/settings'
					element={
						<ProtectedRoute roles={["admin"]}>
							<h1>Admin Settings</h1>
						</ProtectedRoute>
					}
				/>

				<Route path="createuser" element={
					<ProtectedRoute roles={["admin"]}>
						<CreateUserForm />
					</ProtectedRoute>
				} />
				<Route path="users" element={
					<ProtectedRoute roles={["admin"]}>
						<ShowUser />
					</ProtectedRoute>
				} />
				<Route path="address" element={
					<ProtectedRoute roles={["admin"]}>
						<AddAddress />
					</ProtectedRoute>
				} />

				<Route path="salary" element={
					<ProtectedRoute roles={["admin"]}>
						<AddSalaryForm />
					</ProtectedRoute>
				} />

				<Route path="documents" element={
					<ProtectedRoute roles={["admin"]}>
						<UserDocumentsPage />
					</ProtectedRoute>
				} />


				
			</Route>





			<Route path='*' element={<h1>404 Not Found</h1>} />
		</Routes>
	);
};

export default AppRoutes;
