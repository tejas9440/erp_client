import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0071E3", // Apple Blue
      light: "#47A1FF",
      dark: "#005BB7",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#1D1D1F", // Apple Black
      light: "#424245",
      contrastText: "#ffffff",
    },
    background: {
      default: "#F5F5F7", // Apple Off-white
      paper: "#ffffff",
    },
    text: {
      primary: "#1D1D1F", // Apple Primary Text
      secondary: "#6E6E73", // Apple Secondary Text
      disabled: "#A1A1A6",
    },
    divider: "#E5E5E5",
    success: {
      main: "#34C759", // Apple Green
      light: "#EAF9EE",
      contrastText: "#ffffff",
    },
    warning: {
      main: "#FF9500", // Apple Orange
      light: "#FFF4E6",
      contrastText: "#ffffff",
    },
    error: {
      main: "#FF3B30", // Apple Red
      light: "#FFEBEA",
      contrastText: "#ffffff",
    },
    info: {
      main: "#5856D6", // Apple Purple
      light: "#EEEEFF",
      contrastText: "#ffffff",
    },
  },

  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif',
    fontSize: 14,
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: "#1D1D1F",
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      color: "#1D1D1F",
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "0px",
      color: "#1D1D1F",
    },
    h4: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.4, color: "#1D1D1F" },
    h5: { fontSize: "1.0625rem", fontWeight: 600, color: "#1D1D1F" },
    h6: { fontSize: "0.9375rem", fontWeight: 600, color: "#1D1D1F" },
    body1: { fontSize: "1rem", lineHeight: 1.5, color: "#1D1D1F" },
    body2: { fontSize: "0.875rem", lineHeight: 1.5, color: "#6E6E73" },
    caption: { fontSize: "0.75rem", lineHeight: 1.4, color: "#6E6E73" },
    overline: {
      fontSize: "0.6875rem",
      fontWeight: 600,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      color: "#6E6E73",
    },
    button: {
      fontWeight: 500,
      textTransform: "none",
      fontSize: "0.875rem",
      letterSpacing: "0px",
    },
    subtitle1: { fontSize: "1rem", fontWeight: 500, lineHeight: 1.5, color: "#1D1D1F" },
    subtitle2: { fontSize: "0.875rem", fontWeight: 500, lineHeight: 1.5, color: "#6E6E73" },
  },

  shape: { borderRadius: 12 },

  shadows: [
    "none",
    "0 2px 8px rgba(0,0,0,0.04)",
    "0 4px 12px rgba(0,0,0,0.06)",
    "0 8px 24px rgba(0,0,0,0.08)",
    "0 12px 32px rgba(0,0,0,0.10)",
    "0 16px 48px rgba(0,0,0,0.12)",
    "0 20px 56px rgba(0,0,0,0.14)",
    "0 24px 64px rgba(0,0,0,0.16)",
    "0 28px 72px rgba(0,0,0,0.18)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
    "0 32px 80px rgba(0,0,0,0.20)",
  ],

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F5F5F7",
          color: "#1D1D1F",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
        "*": { boxSizing: "border-box" },
        "::selection": {
          background: "rgba(0,113,227,0.15)",
          color: "#0071E3",
        },
      },
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 20px",
          fontWeight: 500,
          transition: "all 0.2s ease",
          "&:active": { transform: "scale(0.97)" },
        },
        sizeSmall: { padding: "6px 14px", fontSize: "0.8125rem" },
        sizeLarge: { padding: "12px 28px", fontSize: "0.9375rem" },
        containedPrimary: {
          backgroundColor: "#0071E3",
          "&:hover": {
            backgroundColor: "#0077ED",
          },
        },
        outlinedPrimary: {
          borderColor: "#0071E3",
          color: "#0071E3",
          "&:hover": { background: "rgba(0,113,227,0.05)", borderColor: "#0071E3" },
        },
        text: {
          "&:hover": { background: "rgba(0,0,0,0.04)" },
        },
      },
    },

    MuiTextField: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            background: "#ffffff",
            fontSize: "0.9375rem",
            transition: "all 0.2s ease",
            "& fieldset": { borderColor: "#E5E5E5" },
            "&:hover fieldset": { borderColor: "#D2D2D7" },
            "&.Mui-focused": {
              "& fieldset": {
                borderColor: "#0071E3",
                borderWidth: "1px",
                boxShadow: "0 0 0 4px rgba(0,113,227,0.12)",
              },
            },
          },
          "& .MuiInputLabel-root": { fontSize: "0.9375rem", color: "#86868B" },
        },
      },
    },

    MuiSelect: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: {
          borderRadius: 10,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E5E5E5" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#D2D2D7" },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid #E5E5E5",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          background: "#ffffff",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          },
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 16 },
        elevation1: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          border: "1px solid #E5E5E5",
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          "& th": {
            fontSize: "0.75rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#86868B",
            padding: "16px",
            background: "#FBFBFD",
            borderBottom: "1px solid #E5E5E5",
          },
        },
      },
    },

    MuiTableBody: {
      styleOverrides: {
        root: {
          "& tr": {
            borderBottom: "1px solid #F5F5F7",
            transition: "background 0.2s ease",
            "&:hover": { background: "#FBFBFD" },
            "&:last-child td": { borderBottom: "none" },
          },
          "& td": {
            padding: "16px",
            fontSize: "0.9375rem",
            color: "#1D1D1F",
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontWeight: 500 },
      },
    },

    MuiDialog: {
      PaperProps: { elevation: 0 },
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          border: "1px solid #E5E5E5",
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          fontSize: "0.9375rem",
          minHeight: 48,
          color: "#86868B",
          "&.Mui-selected": { color: "#0071E3", fontWeight: 600 },
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: "#0071E3", height: 2 },
        root: { borderBottom: "1px solid #E5E5E5" },
      },
    },

    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: 600, backgroundColor: "#E5E5E5", color: "#1D1D1F" },
      },
    },
  },
});

export default theme;

