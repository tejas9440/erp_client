import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
  InputAdornment,
  CircularProgress,
  Divider,
  Alert,
} from "@mui/material";
import {
  MailOutline,
  LockOutlined,
  VerifiedUser,
  NavigateNext,
  Hub,
  Security,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import bg from "../assets/images/loginbg.jpg"; // Keep for context but enhance overlay
import logo from "../assets/images/logo.png";
import { getProfile, loginUser } from "../Redux/Action/authActions";
import { useNavigate } from "react-router-dom";
import { getToken } from "firebase/messaging";
import { messaging } from "../../src/firebase";
import { useEffect, useState } from "react";

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#F5F5F7",
    transition: "all 0.2s ease",
    border: "1px solid transparent",
    "&:hover": {
      backgroundColor: "#E8E8ED",
    },
    "&.Mui-focused": {
      backgroundColor: "#FFFFFF",
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: "2px",
        borderColor: "#0071E3",
      },
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: "0.9rem",
    color: "#6E6E73",
    "&.Mui-focused": {
      color: "#0071E3",
    },
  },
};

const LoginPage = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [fcmToken, setFcmToken] = useState("");

  useEffect(() => {
    const fetchFCMToken = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;
        const swReg = await navigator.serviceWorker.register(
          "/firebase-messaging-sw.js",
        );
        await navigator.serviceWorker.ready;
        const token = await getToken(messaging, {
          vapidKey:
            "BGSMG_-J-3BoSvX_h4myyrDCVqmORvLTxrB7LewxHgA3l3OaV1WR-3GPUy8h-tnfP3ARyE_TUj0AScAbjSKn29w",
          serviceWorkerRegistration: swReg,
        });
        if (token) setFcmToken(token);
      } catch (err) {
        console.error("FCM Error:", err);
      }
    };
    fetchFCMToken();
  }, []);

  const formik = useFormik({
    initialValues: { email: "", password: "", remember: false },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Specify a valid enterprise email")
        .required("Email address is required"),
      password: Yup.string().required("Identity password is required"),
    }),
    onSubmit: (values) => {
      dispatch(
        loginUser({ email: values.email, password: values.password, fcmToken }),
      )
        .unwrap()
        .then(() => {
          dispatch(getProfile());
          navigate("/timetable");
        })
        .catch((err) => console.error("Login failed:", err));
    },
  });

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        bgcolor: "#FFFFFF",
      }}
    >
      {/* ── Left Side: Aesthetic Hero ─────────────────────────────────────────── */}
      <Box
        sx={{
          flex: "0 0 52%",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          p: 8,
          bgcolor: "#000",
        }}
      >
        {/* Abstract Architectural Background */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.65,
            filter: "grayscale(20%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(0,113,227,0.3) 0%, rgba(0,0,0,0.8) 100%)",
          }}
        />

        {/* Brand Identity */}
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              component="img"
              src={logo}
              alt="Logo"
              sx={{
                width: 44,
                height: 44,
                borderRadius: "12px",
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
              }}
            />
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "1.4rem",
                color: "#FFF",
                letterSpacing: "-0.02em",
              }}
            >
              HNS ERP System
            </Typography>
          </Stack>
        </Box>

        {/* Value Prop */}
        <Box sx={{ position: "relative", zIndex: 2, maxWidth: 480 }}>
          <Typography
            sx={{
              color: "#FFF",
              fontSize: "3.5rem",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
              mb: 3,
            }}
          >
            Design the future of{" "}
            <Box component="span" sx={{ color: "#0071E3" }}>
              management.
            </Box>
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "1.2rem",
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            A unified ecosystem for institutional governance, clinical
            operations, and academic excellence.
          </Typography>
        </Box>

        {/* Footer info */}
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "0.85rem",
              fontWeight: 500,
            }}
          ></Typography>
        </Box>
      </Box>

      {/* ── Right Side: Minimalist Login ─────────────────────────────────────── */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 4, md: 10 },
          bgcolor: "#FFFFFF",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 380 }}>
          {/* Mobile-only Branding */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              mb: 6,
              alignItems: "center",
              gap: 2,
            }}
          >
            <img
              src={logo}
              alt="Logo"
              style={{ width: 40, height: 40, borderRadius: "8px" }}
            />
            <Typography
              sx={{ fontWeight: 800, fontSize: "1.2rem", color: "#1D1D1F" }}
            >
              Shree H.N.Shukla College
            </Typography>
          </Box>

          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontWeight: 700,
                color: "#1D1D1F",
                fontSize: "2.5rem",
                mb: 1,
                letterSpacing: "-0.03em",
              }}
            >
              Sign In
            </Typography>
            <Typography
              sx={{ color: "#86868B", fontSize: "1.05rem", fontWeight: 500 }}
            >
              Access the central control network.
            </Typography>
          </Box>

          {error && (
            <Alert
              severity="error"
              icon={<Security />}
              sx={{
                mb: 4,
                borderRadius: "12px",
                bgcolor: "rgba(255,59,48,0.05)",
                color: "#FF3B30",
                border: "1px solid rgba(255,59,48,0.1)",
                "& .MuiAlert-icon": { color: "#FF3B30" },
              }}
            >
              {error}
            </Alert>
          )}

          <form onSubmit={formik.handleSubmit} noValidate>
            <Stack spacing={4}>
              <Box>
                <TextField
                  id="login-email"
                  name="email"
                  type="email"
                  fullWidth
                  label="Email"
                  placeholder="name@gmail.com"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  sx={fieldStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MailOutline sx={{ fontSize: 20, color: "#8E8E93" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Box>
                <TextField
                  id="login-password"
                  name="password"
                  type="password"
                  fullWidth
                  label="Password"
                  placeholder="••••••••"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.password && Boolean(formik.errors.password)
                  }
                  helperText={formik.touched.password && formik.errors.password}
                  sx={fieldStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined sx={{ fontSize: 20, color: "#8E8E93" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      id="login-remember"
                      name="remember"
                      size="small"
                      checked={formik.values.remember}
                      onChange={formik.handleChange}
                      sx={{
                        color: "#E5E5E5",
                        "&.Mui-checked": { color: "#0071E3" },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#6E6E73",
                        fontWeight: 500,
                      }}
                    >
                      Keep me signed in
                    </Typography>
                  }
                />
              </Stack>

              <Button
                id="login-submit-btn"
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                endIcon={!loading && <NavigateNext />}
                sx={{
                  py: 2,
                  fontSize: "1rem",
                  fontWeight: 700,
                  bgcolor: "#0071E3",
                  borderRadius: "16px",
                  textTransform: "none",
                  boxShadow: "0 8px 32px rgba(0, 113, 227, 0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "#0077ED",
                    boxShadow: "0 12px 48px rgba(0, 113, 227, 0.4)",
                    transform: "translateY(-2px)",
                  },
                  "&.Mui-disabled": { bgcolor: "#F5F5F7", color: "#8E8E93" },
                }}
              >
                {loading ? (
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <CircularProgress size={18} color="inherit" thickness={6} />
                    <Typography sx={{ fontWeight: 700 }}>Sign in...</Typography>
                  </Stack>
                ) : (
                  "Sign in"
                )}
              </Button>
            </Stack>
          </form>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
