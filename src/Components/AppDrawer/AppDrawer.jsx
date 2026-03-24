import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	Drawer,
	Box,
	IconButton,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { closeDrawer } from "../../Redux/Slice/SidebarSlice"; // Ensure this path is correct
import Sidebar from "./../Sidebar/Sidebar";

const AppDrawer = () => {
	const dispatch = useDispatch();
	const { isOpen } = useSelector((state) => state.drawer);

	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

	// Close drawer automatically if screen becomes large
	useEffect(() => {
		if (!isSmallScreen && isOpen) {
			dispatch(closeDrawer());
		}
	}, [isSmallScreen, isOpen, dispatch]);

	// Only render drawer on small screens
	if (!isSmallScreen) return null;

	return (
		<Drawer
			anchor='right'
			open={isOpen}
			onClose={() => dispatch(closeDrawer())}
		>
			<Box
				sx={{
					display: "flex",
					flexDirection: "column",
					height: "100%",
					color: "#fff",
					bgcolor: "#1e293b",

				}}
			>
				<IconButton
					onClick={() => dispatch(closeDrawer())}
					sx={{ color: "white", ml: "auto" }}
				>
					<CloseIcon />
				</IconButton>


				<Sidebar px={1} py={0} />
			</Box>
		</Drawer>
	);
};

export default AppDrawer;
