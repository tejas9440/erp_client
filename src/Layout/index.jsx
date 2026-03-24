import {
  Box,
  CssBaseline,
  Button,
  useMediaQuery,
  Alert,
  Snackbar,
  Typography,
} from "@mui/material";
import Sidebar from "../Components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import Header from "../Components/Header/Header";
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { onMessage } from "firebase/messaging";
import { messaging } from "../firebase";

const Layout = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState({
    title: "",
    body: "",
  });
  const [permissionSnackbarOpen, setPermissionSnackbarOpen] = useState(false);

  // ── Notification Permission ────────────────────────────────────────────
  useEffect(() => {
    if (typeof Notification === "undefined") return;
    const perm = Notification.permission;
    if (perm === "default") setPermissionSnackbarOpen(true);
  }, []);

  const requestNotificationPermission = async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        new Notification("🎉 Notifications enabled!", {
          body: "You'll now receive alerts.",
        });
      }
    } catch (err) {
      console.error("Failed to request permission:", err);
    } finally {
      setPermissionSnackbarOpen(false);
    }
  };

  // ── Foreground FCM ────────────────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = onMessage(messaging, (payload) => {
      const title =
        payload?.notification?.title ||
        payload?.data?.title ||
        "🔔 Notification";
      const body =
        payload?.notification?.body ||
        payload?.data?.body ||
        "You have a new message.";
      setSnackbarMessage({ title, body });
      setSnackbarOpen(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (snackbarOpen) {
      const audio = new Audio("/audio.wav");
      audio.play().catch(() => {});
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      const timer = setTimeout(() => setSnackbarOpen(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [snackbarOpen]);

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#F5F5F7",
      }}
    >
      <CssBaseline />

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <Header />

      {/* ── Body: Sidebar + Content ──────────────────────────────────────── */}
      <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Sidebar — hidden on mobile */}
        {!isSmallScreen && <Sidebar />}

        {/* Main content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            overflow: "auto",
            bgcolor: "#F5F5F7",
            minWidth: 0,
            // Subtle scrollbar
            "&::-webkit-scrollbar": { width: 5, height: 5 },
            "&::-webkit-scrollbar-thumb": {
              background: "rgba(0,0,0,0.1)",
              borderRadius: 10,
              "&:hover": { background: "rgba(0,0,0,0.2)" },
            },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <Outlet />
        </Box>
      </Box>

      {/* ── FCM Foreground Toast ─────────────────────────────────────────── */}
      {snackbarOpen && (
        <Box
          onClick={() => setSnackbarOpen(false)}
          sx={{
            position: "fixed",
            bottom: 32,
            right: 32,
            zIndex: 1500,
            animation: "fadeScaleIn 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
            "@keyframes fadeScaleIn": {
              "0%": { opacity: 0, transform: "scale(0.9) translateY(10px)" },
              "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
            }
          }}
        >
          <Box
            sx={{
              bgcolor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(20px)",
              color: "#1D1D1F",
              borderRadius: "20px",
              p: 3,
              minWidth: 320,
              maxWidth: 400,
              boxShadow: "0 20px 48px rgba(0,0,0,0.12)",
              border: "1px solid rgba(0,0,0,0.05)",
              cursor: "pointer",
              transition: "all 0.2s ease-in-out",
              "&:hover": { transform: "scale(1.02)", boxShadow: "0 24px 56px rgba(0,0,0,0.15)" },
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1rem",
                mb: 0.5,
                color: "#1D1D1F",
                letterSpacing: "-0.01em"
              }}
            >
              {snackbarMessage.title}
            </Typography>
            <Typography
              sx={{ fontSize: "0.9375rem", color: "#6E6E73", lineHeight: 1.4 }}
            >
              {snackbarMessage.body}
            </Typography>

            {/* Progress bar */}
            <Box
              sx={{
                mt: 2,
                height: 3,
                borderRadius: 2,
                bgcolor: "rgba(0,0,0,0.05)",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  bgcolor: "#0071E3",
                  borderRadius: 2,
                  animation: "progressShrink 5s linear forwards",
                  "@keyframes progressShrink": {
                    "0%": { width: "100%" },
                    "100%": { width: "0%" }
                  }
                }}
              />
            </Box>
          </Box>
        </Box>
      )}

      {/* ── Notification Permission Banner ────────────────────────────────── */}
      <Snackbar
        open={permissionSnackbarOpen}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{ top: { xs: 80, sm: 80 } }}
      >
        <Alert
          severity="info"
          variant="outlined"
          action={
            <Button
              size="small"
              onClick={requestNotificationPermission}
              sx={{
                fontWeight: 700,
                color: "#0071E3",
                fontSize: "0.8125rem",
                textTransform: "none",
                "&:hover": { bgcolor: "rgba(0,113,227,0.05)" }
              }}
            >
              Allow
            </Button>
          }
          sx={{
            bgcolor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(15px)",
            borderColor: "rgba(0,0,0,0.1)",
            color: "#1D1D1F",
            borderRadius: "16px",
            fontSize: "0.9375rem",
            boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
            ".MuiAlert-icon": { color: "#0071E3" },
          }}
        >
          Enable push notifications for real-time surgical updates.
        </Alert>
      </Snackbar>
    </Box>

  );
};

export default Layout;
