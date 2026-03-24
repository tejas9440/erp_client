import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Tooltip,
  Typography,
  Divider,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
  Inbox as InboxIcon,
  Mail as MailIcon,
  ExpandLess,
  ExpandMore,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from "@mui/icons-material";
import SpeakerNotesIcon from "@mui/icons-material/SpeakerNotes";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import TaskIcon from "@mui/icons-material/Task";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { closeDrawer } from "../../Redux/Slice/SidebarSlice";

// ─── Nav config ────────────────────────────────────────────────────────────
const menuConfig = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: <DashboardIcon sx={{ fontSize: 20 }} />,
    path: "/",
    roles: ["admin", "user"],
  },
  {
    id: "timetable",
    title: "Timetable",
    icon: <AccessTimeIcon sx={{ fontSize: 20 }} />,
    path: "/timetable",
    roles: ["admin", "user"],
  },
  {
    id: "tasks",
    title: "Tasks",
    icon: <TaskIcon sx={{ fontSize: 20 }} />,
    path: "/tasks",
    roles: ["admin", "user"],
  },
  {
    id: "project",
    title: "Projects",
    icon: <AccountTreeIcon sx={{ fontSize: 20 }} />,
    path: "/project",
    roles: ["admin", "user"],
  },
  {
    id: "notes",
    title: "Notes",
    icon: <SpeakerNotesIcon sx={{ fontSize: 20 }} />,
    path: "/notes",
    roles: ["admin", "user"],
  },
  {
    id: "profile",
    title: "Profile",
    icon: <SettingsIcon sx={{ fontSize: 20 }} />,
    path: "/profile",
    roles: ["admin", "user"],
  },
  {
    id: "users",
    title: "Users",
    icon: <AccountCircleIcon sx={{ fontSize: 20 }} />,
    path: "/users",
    roles: ["admin"],
  },
  {
    id: "events",
    title: "Events",
    icon: <MailIcon sx={{ fontSize: 20 }} />,
    roles: ["admin", "user"],
    children: [
      {
        id: "events-list",
        title: "All Events",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "/allevents",
        roles: ["admin", "user"],
      },
      {
        id: "eventsplanner",
        title: "Planner",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "/eventplanner",
        roles: ["admin", "user"],
      },
    ],
  },
  {
    id: "setting",
    title: "Settings",
    icon: <InboxIcon sx={{ fontSize: 20 }} />,
    roles: ["admin", "user"],
    children: [
      {
        id: "stafftype",
        title: "Staff Type",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "setting/stafftype",
        roles: ["admin"],
      },
      {
        id: "designation",
        title: "Designation",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "setting/designation",
        roles: ["admin"],
      },
      {
        id: "department",
        title: "Department",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "setting/department",
        roles: ["admin"],
      },
      {
        id: "category",
        title: "Category",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "setting/category",
        roles: ["admin"],
      },
      {
        id: "holiday",
        title: "Holidays",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "holidays",
        roles: ["admin", "user"],
      },
      {
        id: "load",
        title: "Load",
        icon: <MailIcon sx={{ fontSize: 18 }} />,
        path: "load",
        roles: ["admin"],
      },
    ],
  },
];

const MAIN_IDS = ["dashboard", "timetable", "tasks", "project", "notes"];
const ADMIN_IDS = ["users", "events", "setting"];
const SIDEBAR_EXPANDED_W = 240;
const SIDEBAR_COLLAPSED_W = 64;

const Sidebar = ({ px = 1, py = 1.5 }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [openMenus, setOpenMenus] = useState({});
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = (id) =>
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));

  const filteredMenu = menuConfig.filter((item) => item.roles.includes(role));

  const mainItems = filteredMenu.filter((i) => MAIN_IDS.includes(i.id));
  const adminItems = filteredMenu.filter((i) => ADMIN_IDS.includes(i.id));
  const otherItems = filteredMenu.filter(
    (i) => !MAIN_IDS.includes(i.id) && !ADMIN_IDS.includes(i.id),
  );
  const profileItem = filteredMenu.find((i) => i.id === "profile");

  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED_W : SIDEBAR_EXPANDED_W;

  const NavItem = ({ item, depth = 0 }) => {
    const children = item.children?.filter((c) => c.roles.includes(role)) || [];
    const isActive = location.pathname === item.path || (item.children && item.children.some(c => location.pathname === c.path));
    const isExactActive = location.pathname === item.path;
    const isOpen = openMenus[item.id];

    const button = (
      <ListItemButton
        id={`sidebar-${item.id}`}
        onClick={() => {
          if (children.length > 0) {
            handleToggle(item.id);
          } else {
            navigate(item.path);
            dispatch(closeDrawer());
          }
        }}
        sx={{
          borderRadius: "10px",
          mx: 1,
          my: 0.5,
          py: 1,
          px: collapsed ? 1 : depth > 0 ? 3 : 2,
          minHeight: 40,
          gap: collapsed ? 0 : 2,
          justifyContent: collapsed ? "center" : "flex-start",
          transition: "all 0.2s ease",
          position: "relative",
          color: isExactActive ? "#0071E3" : "#6E6E73",
          bgcolor: isExactActive ? "rgba(0, 113, 227, 0.05)" : "transparent",
          "&:hover": {
            bgcolor: isExactActive
              ? "rgba(0, 113, 227, 0.1)"
              : "#F5F5F7",
            color: isExactActive ? "#0071E3" : "#1D1D1F",
          },
        }}
      >
        <ListItemIcon
          sx={{
            color: "inherit",
            minWidth: "auto",
            opacity: isActive ? 1 : 0.7,
            transition: "all 0.2s ease",
          }}
        >
          {item.icon}
        </ListItemIcon>

        {!collapsed && (
          <>
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                fontSize: depth > 0 ? "0.875rem" : "0.9375rem",
                fontWeight: isExactActive ? 600 : 500,
                color: "inherit",
                noWrap: true,
              }}
            />
            {children.length > 0 &&
              (isOpen ? (
                <ExpandLess sx={{ fontSize: 18, opacity: 0.5 }} />
              ) : (
                <ExpandMore sx={{ fontSize: 18, opacity: 0.5 }} />
              ))}
          </>
        )}
      </ListItemButton>
    );

    return (
      <React.Fragment key={item.id}>
        {collapsed && item.path ? (
          <Tooltip title={item.title} placement="right" arrow>
            {button}
          </Tooltip>
        ) : (
          button
        )}

        {!collapsed && children.length > 0 && (
          <Collapse in={isOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {children.map((child) => (
                <NavItem key={child.id} item={child} depth={1} />
              ))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  const SectionLabel = ({ label }) =>
    !collapsed ? (
      <Typography
        sx={{
          fontSize: "0.75rem",
          fontWeight: 600,
          letterSpacing: "0.02em",
          textTransform: "none",
          color: "#86868B",
          px: 3,
          pt: 3,
          pb: 1,
        }}
      >
        {label}
      </Typography>
    ) : (
      <Divider sx={{ borderColor: "#F5F5F7", my: 1, mx: 2 }} />
    );

  return (
    <Box
      component="nav"
      sx={{
        height: "100%",
        width: sidebarWidth,
        flexShrink: 0,
        bgcolor: "#ffffff",
        color: "#1D1D1F",
        display: "flex",
        flexDirection: "column",
        overflowX: "hidden",
        overflowY: "auto",
        transition: "width 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
        borderRight: "1px solid #E5E5E5",
        "&::-webkit-scrollbar": { width: 4 },
        "&::-webkit-scrollbar-thumb": {
          background: "#E5E5E5",
          borderRadius: 4,
        },
        scrollbarWidth: "none",
      }}
    >
      <Box sx={{ flex: 1, py: 1 }}>
        <SectionLabel label="Main" />
        <List component="nav" disablePadding>
          {mainItems.map((item) => (
            <NavItem key={item.id} item={item} />
          ))}
        </List>

        {adminItems.length > 0 && (
          <>
            <SectionLabel label="Management" />
            <List component="nav" disablePadding>
              {adminItems.map((item) => (
                <NavItem key={item.id} item={item} />
              ))}
            </List>
          </>
        )}

        {otherItems.length > 0 && (
          <List component="nav" disablePadding sx={{ mt: 1 }}>
            {otherItems.map((item) => (
              <NavItem key={item.id} item={item} />
            ))}
          </List>
        )}
      </Box>

      <Box sx={{ mt: "auto", pb: 2 }}>
        {profileItem && (
          <Box sx={{ px: 0, pb: 1 }}>
            <NavItem item={profileItem} />
          </Box>
        )}

        <Divider sx={{ borderColor: "#F5F5F7", mx: 2, mb: 1 }} />

        <Box
          id="sidebar-collapse-btn"
          onClick={() => setCollapsed((c) => !c)}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            px: 3,
            py: 1.5,
            cursor: "pointer",
            color: "#86868B",
            transition: "all 0.2s ease",
            "&:hover": {
              bgcolor: "#F5F5F7",
              color: "#1D1D1F",
            },
          }}
        >
          {collapsed ? (
            <ChevronRightIcon sx={{ fontSize: 20 }} />
          ) : (
            <>
              <ListItemIcon sx={{ minWidth: "auto", mr: 2, color: "inherit" }}>
                <ChevronLeftIcon sx={{ fontSize: 20 }} />
              </ListItemIcon>
              <Typography
                sx={{ fontSize: "0.875rem", fontWeight: 500 }}
              >
                Hide Sidebar
              </Typography>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;
