import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Avatar,
  Typography,
  IconButton,
  useMediaQuery,
  Menu,
  MenuItem,
  InputBase,
  Divider,
  Tooltip,
  Badge,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { useTheme } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { openDrawer } from "../../Redux/Slice/SidebarSlice";
import { logout } from "../../Redux/Slice/authSlice";
import logo from "../../assets/images/logo.png";
import TodayTimetableMenu from "../TodayTimetableMenu/TodayTimetableMenu";

const Header = () => {
  const fullName = useSelector((state) => state?.auth?.user?.fullName);
  const data = useSelector((state) => state?.auth?.user);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
  };
  const handleProfile = () => {
    navigate("/profile");
    handleMenuClose();
  };

  const initials = fullName
    ? fullName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <Box
      component="header"
      sx={{
        height: 60,
        px: { xs: 2, md: 4 },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid #E5E5E5",
        position: "sticky",
        top: 0,
        zIndex: 1100,
        gap: 2,
      }}
    >
      {/* ── Left: Logo + App Name ── */}
      <Box display="flex" alignItems="center" gap={2} sx={{ flexShrink: 0 }}>
        {isMobile && (
          <IconButton
            onClick={() => dispatch(openDrawer())}
            size="small"
            sx={{ color: "#1D1D1F", "&:hover": { bgcolor: "#F5F5F7" } }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
        )}

        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            component="img"
            src={logo}
            alt="ERP Logo"
            sx={{
              height: 32,
              width: 32,
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />
          {!isMobile && (
            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "1rem",
                  color: "#1D1D1F",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                Shree H.N.Shukla College
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* ── Center: Search Bar ── */}
      {!isMobile && (
        <Box sx={{ flex: 1, maxWidth: 480, mx: 4 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              bgcolor: "#F5F5F7",
              borderRadius: "10px",
              px: 2,
              py: 1,
              transition: "all 0.2s ease",
              border: "1px solid transparent",
              "&:hover": {
                bgcolor: "#EDEDF0",
              },
              "&:focus-within": {
                bgcolor: "#ffffff",
                borderColor: "#0071E3",
                boxShadow: "0 0 0 4px rgba(0, 113, 227, 0.08)",
              },
            }}
          >
            <SearchIcon
              sx={{ color: "#86868B", fontSize: 20, flexShrink: 0 }}
            />
            <InputBase
              placeholder="Search everything…"
              sx={{
                flex: 1,
                fontSize: "0.9375rem",
                color: "#1D1D1F",
                "& input::placeholder": { color: "#86868B", opacity: 1 },
              }}
              inputProps={{ "aria-label": "global search" }}
            />
            <Box
              sx={{
                display: "flex",
                gap: 0.5,
                flexShrink: 0,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "#86868B",
                  bgcolor: "#E5E5E5",
                  px: 0.75,
                  py: 0.25,
                  borderRadius: "4px",
                  fontFamily: "inherit",
                }}
              >
                ⌘K
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {/* ── Right: Actions + Profile ── */}
      <Box display="flex" alignItems="center" gap={1} sx={{ flexShrink: 0 }}>
        {/* Timetable quick menu */}
        <TodayTimetableMenu timetables={data?.teachingTimetables} />

        {/* Notifications bell */}
        <IconButton
          id="header-notifications-btn"
          size="small"
          sx={{
            color: "#1D1D1F",
            width: 40,
            height: 40,
            "&:hover": { bgcolor: "#F5F5F7" },
          }}
        >
          <Badge
            variant="dot"
            sx={{
              "& .MuiBadge-badge": {
                bgcolor: "#FF3B30",
                width: 8,
                height: 8,
                borderRadius: "50%",
              },
            }}
          >
            <NotificationsOutlinedIcon sx={{ fontSize: 22 }} />
          </Badge>
        </IconButton>

        {/* Profile button */}
        <Box
          id="header-profile-btn"
          onClick={handleMenuOpen}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            pl: 1,
            pr: 0.5,
            py: 0.5,
            borderRadius: "10px",
            cursor: "pointer",
            transition: "background 0.2s ease",
            "&:hover": { bgcolor: "#F5F5F7" },
          }}
        >
          <Avatar
            sx={{
              bgcolor: "#F5F5F7",
              color: "#1D1D1F",
              fontWeight: 600,
              width: 32,
              height: 32,
              fontSize: "0.875rem",
              border: "1px solid #E5E5E5",
            }}
          >
            {initials}
          </Avatar>
          {!isMobile && (
            <KeyboardArrowDownIcon
              sx={{
                fontSize: 18,
                color: "#86868B",
                transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
            />
          )}
        </Box>

        {/* Profile Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            elevation: 0,
            sx: {
              mt: 1.5,
              minWidth: 240,
              borderRadius: "16px",
              bgcolor: "#ffffff",
              border: "1px solid #E5E5E5",
              boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
              p: 1,
            },
          }}
        >
          <Box sx={{ px: 2, py: 2, mb: 1 }}>
            <Typography
              sx={{ fontSize: "1rem", fontWeight: 600, color: "#1D1D1F" }}
            >
              {fullName}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: "#6E6E73" }}>
              Staff Member
            </Typography>
          </Box>

          <MenuItem
            id="header-menu-profile"
            onClick={handleProfile}
            sx={{
              gap: 2,
              fontSize: "0.9375rem",
              color: "#1D1D1F",
              py: 1.5,
              px: 2,
              borderRadius: "10px",
              "&:hover": { bgcolor: "#F5F5F7" },
            }}
          >
            <PersonOutlineIcon sx={{ fontSize: 20, color: "#86868B" }} />
            My Profile
          </MenuItem>

          <Divider sx={{ my: 1, mx: 1, borderColor: "#F5F5F7" }} />

          <MenuItem
            id="header-menu-logout"
            onClick={handleLogout}
            sx={{
              gap: 2,
              fontSize: "0.9375rem",
              color: "#FF3B30",
              py: 1.5,
              px: 2,
              borderRadius: "10px",
              "&:hover": { bgcolor: "#FFEBEA" },
            }}
          >
            <LogoutOutlinedIcon sx={{ fontSize: 20, color: "inherit" }} />
            Sign Out
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default Header;
