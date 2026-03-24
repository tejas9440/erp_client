import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  LinearProgress,
  Chip,
  Avatar,
  Divider,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { useNavigate } from "react-router-dom";

// ─── Stat Card ─────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, trend, trendLabel, color, bg }) => (
  <Paper
    elevation={0}
    sx={{
      p: 4,
      borderRadius: "16px",
      border: "1px solid #E5E5E5",
      bgcolor: "#ffffff",
      boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
      transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
      "&:hover": {
        boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
        transform: "translateY(-4px)",
      },
      height: "100%",
    }}
  >
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: "12px",
          bgcolor: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {React.cloneElement(icon, { sx: { color, fontSize: 24 } })}
      </Box>

      {trend !== undefined && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            px: 1.5,
            py: 0.5,
            borderRadius: "99px",
            bgcolor: trend >= 0 ? "#EAF9EE" : "#FFEBEA",
            color: trend >= 0 ? "#34C759" : "#FF3B30",
            fontSize: "0.8125rem",
            fontWeight: 600,
          }}
        >
          {trend >= 0 ? (
            <TrendingUpIcon sx={{ fontSize: 16 }} />
          ) : (
            <TrendingDownIcon sx={{ fontSize: 16 }} />
          )}
          {Math.abs(trend)}%
        </Box>
      )}
    </Box>

    <Box sx={{ mt: 4 }}>
      <Typography
        sx={{
          fontSize: "2.25rem",
          fontWeight: 700,
          color: "#1D1D1F",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          fontSize: "1rem",
          color: "#6E6E73",
          mt: 1,
          fontWeight: 500,
        }}
      >
        {label}
      </Typography>
      {trendLabel && (
        <Typography sx={{ fontSize: "0.8125rem", color: "#86868B", mt: 0.5 }}>
          {trendLabel}
        </Typography>
      )}
    </Box>
  </Paper>
);

// ─── Activity Item ─────────────────────────────────────────────────────────
const ActivityItem = ({ avatar, name, action, time, color }) => (
  <ListItem sx={{ px: 0, py: 2, alignItems: "flex-start" }}>
    <ListItemAvatar sx={{ minWidth: 48 }}>
      <Avatar
        sx={{
          width: 36,
          height: 36,
          bgcolor: color,
          fontSize: "0.875rem",
          fontWeight: 600,
        }}
      >
        {avatar}
      </Avatar>
    </ListItemAvatar>
    <ListItemText
      primary={
        <Typography
          sx={{ fontSize: "0.9375rem", color: "#1D1D1F", lineHeight: 1.5 }}
        >
          <strong>{name}</strong> {action}
        </Typography>
      }
      secondary={
        <Typography sx={{ fontSize: "0.8125rem", color: "#86868B", mt: 0.5 }}>
          {time}
        </Typography>
      }
    />
  </ListItem>
);

// ─── Module Card ─────────────────────────────────────────────────────────
const ModuleCard = ({ icon, title, description, href, color, bg, count }) => {
  const navigate = useNavigate();
  return (
    <Paper
      elevation={0}
      onClick={() => navigate(href)}
      sx={{
        p: 3,
        borderRadius: "16px",
        border: "1px solid #E5E5E5",
        bgcolor: "#ffffff",
        boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
        cursor: "pointer",
        display: "flex",
        gap: 2.5,
        alignItems: "flex-start",
        transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
        "&:hover": {
          borderColor: "#0071E3",
          boxShadow: `0 8px 24px rgba(0,113,227,0.08)`,
          transform: "translateY(-2px)",
          "& .module-arrow": { opacity: 1, transform: "translateX(4px)" },
        },
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: "12px",
          bgcolor: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {React.cloneElement(icon, { sx: { color, fontSize: 22 } })}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <Typography
            sx={{ fontSize: "1rem", fontWeight: 600, color: "#1D1D1F" }}
          >
            {title}
          </Typography>
          {count !== undefined && (
            <Chip
              label={count}
              size="small"
              sx={{
                height: 20,
                fontSize: "0.75rem",
                fontWeight: 700,
                bgcolor: bg,
                color,
                borderRadius: "6px",
              }}
            />
          )}
        </Box>
        <Typography
          sx={{ fontSize: "0.875rem", color: "#6E6E73", lineHeight: 1.5 }}
        >
          {description}
        </Typography>
      </Box>
      <ArrowForwardIcon
        className="module-arrow"
        sx={{
          fontSize: 18,
          color: "#86868B",
          opacity: 0.3,
          transition: "all 0.3s ease",
          mt: 0.5,
        }}
      />
    </Paper>
  );
};

// ─── Dashboard ─────────────────────────────────────────────────────────────
const Dashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const stats = [
    {
      icon: <PeopleOutlineIcon />,
      label: "Total Staff",
      value: "248",
      trend: 4,
      trendLabel: "vs last month",
      color: "#0071E3",
      bg: "rgba(0, 113, 227, 0.05)",
    },
    {
      icon: <AssignmentOutlinedIcon />,
      label: "Active Tasks",
      value: "36",
      trend: -2,
      trendLabel: "vs last week",
      color: "#5856D6",
      bg: "rgba(88, 86, 214, 0.05)",
    },
    {
      icon: <EventOutlinedIcon />,
      label: "Events This Month",
      value: "12",
      trend: 8,
      trendLabel: "vs last month",
      color: "#FF9500",
      bg: "rgba(255, 149, 0, 0.05)",
    },
    {
      icon: <LocalHospitalOutlinedIcon />,
      label: "OPD Patients Today",
      value: "87",
      trend: 15,
      trendLabel: "vs yesterday",
      color: "#30B0C7",
      bg: "rgba(48, 176, 199, 0.05)",
    },
  ];

  const recentActivity = [
    {
      avatar: "RK",
      name: "Raj Kumar",
      action: "added a new staff record",
      time: "2 min ago",
      color: "#0071E3",
    },
    {
      avatar: "PS",
      name: "Priya Sharma",
      action: "created an event — Annual Day",
      time: "18 min ago",
      color: "#5856D6",
    },
    {
      avatar: "AM",
      name: "Ananya M.",
      action: "submitted salary document",
      time: "45 min ago",
      color: "#34C759",
    },
    {
      avatar: "ST",
      name: "Suresh T.",
      action: "marked 32 students present",
      time: "1 hr ago",
      color: "#FF9500",
    },
  ];

  const modules = [
    {
      icon: <SchoolOutlinedIcon />,
      title: "Timetable",
      description: "View & manage class schedules",
      href: "/timetable",
      color: "#0071E3",
      bg: "rgba(0, 113, 227, 0.05)",
      count: 8,
    },
    {
      icon: <AssignmentOutlinedIcon />,
      title: "Tasks",
      description: "Pending tasks & assignments",
      href: "/tasks",
      color: "#5856D6",
      bg: "rgba(88, 86, 214, 0.05)",
      count: 36,
    },
    {
      icon: <PeopleOutlineIcon />,
      title: "Users",
      description: "Staff directory & management",
      href: "/users",
      color: "#0071E3",
      bg: "rgba(0, 113, 227, 0.05)",
    },
    {
      icon: <EventOutlinedIcon />,
      title: "Events",
      description: "Upcoming & past events",
      href: "/allevents",
      color: "#FF9500",
      bg: "rgba(255, 149, 0, 0.05)",
      count: 12,
    },
    {
      icon: <LocalHospitalOutlinedIcon />,
      title: "Hospital",
      description: "OPD, patients & appointments",
      href: "/",
      color: "#FF3B30",
      bg: "rgba(255, 59, 48, 0.05)",
      count: 87,
    },
    {
      icon: <AccessTimeOutlinedIcon />,
      title: "Holidays",
      description: "Official holiday calendar",
      href: "/holidays",
      color: "#555555",
      bg: "#F5F5F7",
    },
  ];

  const taskStatus = [
    { label: "Completed", count: 24, percent: 67, color: "#34C759" },
    { label: "In Progress", count: 9, percent: 25, color: "#FF9500" },
    { label: "Overdue", count: 3, percent: 8, color: "#FF3B30" },
  ];

  return (
    <Box sx={{ p: { xs: 3, md: 5 }, minHeight: "100%", bgcolor: "#F5F5F7" }}>
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <Box sx={{ mb: 6 }}>
        <Typography
          sx={{
            fontSize: "1.125rem",
            color: "#86868B",
            fontWeight: 500,
            mb: 1,
            letterSpacing: "-0.01em",
          }}
        >
          {today}
        </Typography>
        <Typography
          variant="h1"
          sx={{
            fontSize: "3rem",
            fontWeight: 700,
            color: "#1D1D1F",
            mb: 1.5,
            letterSpacing: "-0.03em",
          }}
        >
          Good day! 👋
        </Typography>
        <Typography sx={{ fontSize: "1.25rem", color: "#6E6E73", maxWidth: 600, lineHeight: 1.5 }}>
          Welcome back. Here's what's happening across the ERP platform today.
        </Typography>
      </Box>

      {/* ── Stat Cards ──────────────────────────────────────────────────── */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        {stats.map((s) => (
          <Grid item xs={12} sm={6} lg={3} key={s.label}>
            <StatCard {...s} />
          </Grid>
        ))}
      </Grid>

      {/* ── Main Row: Modules + Sidebar panels ──────────────────────────── */}
      <Grid container spacing={4}>
        {/* Quick Access Modules */}
        <Grid item xs={12} lg={8}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: "24px",
              border: "1px solid #E5E5E5",
              bgcolor: "#ffffff",
              boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                px: 4,
                py: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #F5F5F7",
              }}
            >
              <Typography
                sx={{ fontWeight: 600, fontSize: "1.25rem", color: "#1D1D1F", letterSpacing: "-0.01em" }}
              >
                Quick Access
              </Typography>
              <Button size="small" sx={{ color: "#0071E3", fontWeight: 500 }}>
                View All
              </Button>
            </Box>
            <Box sx={{ p: 4 }}>
              <Grid container spacing={3}>
                {modules.map((m) => (
                  <Grid item xs={12} sm={6} key={m.title}>
                    <ModuleCard {...m} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Right column: Task stats + Activity */}
        <Grid item xs={12} lg={4}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {/* Task Progress Card */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: "24px",
                border: "1px solid #E5E5E5",
                bgcolor: "#ffffff",
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              }}
            >
              <Box
                sx={{
                  px: 4,
                  py: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #F5F5F7",
                }}
              >
                <Typography
                  sx={{ fontWeight: 600, fontSize: "1.25rem", color: "#1D1D1F" }}
                >
                  Task Summary
                </Typography>
                <Chip
                  label={`${36} total`}
                  size="small"
                  sx={{
                    bgcolor: "rgba(0, 113, 227, 0.05)",
                    color: "#0071E3",
                    fontWeight: 700,
                    borderRadius: "8px",
                  }}
                />
              </Box>
              <Box sx={{ p: 4 }}>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 4 }}
                >
                  {taskStatus.map(({ label, count, percent, color }) => (
                    <Box key={label}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1.5,
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                        >
                          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: color }} />
                          <Typography
                            sx={{
                              fontSize: "1rem",
                              color: "#1D1D1F",
                              fontWeight: 500,
                            }}
                          >
                            {label}
                          </Typography>
                        </Box>
                        <Typography
                          sx={{ fontSize: "1rem", fontWeight: 700, color: "#1D1D1F" }}
                        >
                          {count}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={percent}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: "#F5F5F7",
                          "& .MuiLinearProgress-bar": {
                            bgcolor: color,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Box>
                <Button
                  variant="outlined"
                  fullWidth
                  href="/tasks"
                  sx={{ mt: 5, py: 1.5, borderRadius: "12px", fontSize: "0.9375rem" }}
                >
                  Manage All Tasks
                </Button>
              </Box>
            </Paper>

            {/* Recent Activity */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: "24px",
                border: "1px solid #E5E5E5",
                bgcolor: "#ffffff",
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              }}
            >
              <Box
                sx={{
                  px: 4,
                  py: 3,
                  borderBottom: "1px solid #F5F5F7",
                }}
              >
                <Typography
                  sx={{ fontWeight: 600, fontSize: "1.25rem", color: "#1D1D1F" }}
                >
                  Recent Activity
                </Typography>
              </Box>
              <Box sx={{ px: 4, py: 2 }}>
                <List disablePadding>
                  {recentActivity.map((item, i) => (
                    <React.Fragment key={i}>
                      <ActivityItem {...item} />
                      {i < recentActivity.length - 1 && (
                        <Divider sx={{ borderColor: "#F5F5F7" }} />
                      )}
                    </React.Fragment>
                  ))}
                </List>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
