// import { useEffect, useState } from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { getProfile } from "../../Redux/Action/authActions";
// import { logout } from "../../Redux/Slice/authSlice";
// import { closeDrawer } from "../../Redux/Slice/SidebarSlice";

// const ProtectedRoute = ({ children, roles = [] }) => {
// 	const dispatch = useDispatch();
// 	const location = useLocation();

// 	const { token, role, loading } = useSelector((state) => state.auth);
// 	const [initialCheckDone, setInitialCheckDone] = useState(false);

// 	const localToken = localStorage.getItem("token");

// 	useEffect(() => {
// 		// Check for token mismatch or missing token
// 		if (!localToken || token !== localToken) {
// 			dispatch(logout());
// 			dispatch(closeDrawer());
// 			return;
// 		}

// 		// If token is there, but no role/profile info, fetch it
// 		if (token && !role && !loading) {
// 			dispatch(getProfile())
// 				.unwrap()
// 				.catch(() => {
// 					dispatch(logout());
// 					dispatch(closeDrawer());
// 				})
// 				.finally(() => setInitialCheckDone(true));
// 		} else {
// 			setInitialCheckDone(true);
// 		}
// 	}, [dispatch, token, role, localToken, loading]);

// 	// Still checking token/role
// 	// if (!initialCheckDone || loading) {
// 	// 	return <div>Loading...</div>;
// 	// }

// 	// Not authenticated
// 	if (!token) {
// 		return <Navigate to='/login' replace state={{ from: location }} />;
// 	}

// 	// Not authorized
// 	if (roles.length > 0 && !roles.includes(role)) {
// 		// Allow admin override for user routes (optional)
// 		const isAdminAccessingUserRoute = role === "admin" && roles.includes("user");
// 		if (!isAdminAccessingUserRoute) {
// 			return <Navigate to='/' replace />;
// 		}
// 	}

// 	// All checks passed
// 	return children;
// };

// export default ProtectedRoute;

import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../../Redux/Action/authActions";
import { logout } from "../../Redux/Slice/authSlice";
import { closeDrawer } from "../../Redux/Slice/SidebarSlice";
import { Box, CircularProgress, Typography } from "@mui/material";


const ProtectedRoute = ({ children, roles = [] }) => {
	const dispatch = useDispatch();
	const location = useLocation();

	const { token, role, loading } = useSelector((state) => state.auth);
	const [initialCheckDone, setInitialCheckDone] = useState(false);

	const localToken = localStorage.getItem("token");

	useEffect(() => {
		if (!localToken || token !== localToken) {
			dispatch(logout());
			dispatch(closeDrawer());
			setInitialCheckDone(true);
			return;
		}

		if (token && !role && !loading) {
			dispatch(getProfile())
				.unwrap()
				.catch(() => {
					dispatch(logout());
					dispatch(closeDrawer());
				})
				.finally(() => setInitialCheckDone(true));
		} else {
			setInitialCheckDone(true);
		}
	}, [dispatch, token, role, localToken, loading]);

	//  Don't render until initial check is done
	if (!initialCheckDone) {
		return (
			<Box
				sx={{
					height: "100vh",
					width: "100vw",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "#f4f6f8",
				}}
			>
				<CircularProgress size={60} thickness={5} />
				<Typography
					mt={2}
					variant='h6'
					sx={{ color: "#555", animation: "fadeIn 1s ease-in-out" }}
				>
					Loading...
				</Typography>
			</Box>
		);
	}

	//  Not authenticated
	if (!token) {
		return <Navigate to='/login' replace state={{ from: location }} />;
	}

	//  Not authorized
	if (roles.length > 0 && !roles.includes(role)) {
		const isAdminAccessingUserRoute =
			role === "admin" && roles.includes("user");
		if (!isAdminAccessingUserRoute) {
			return <Navigate to='/' replace />;
		}
	}

	//  All checks passed
	return children;
};

export default ProtectedRoute;
