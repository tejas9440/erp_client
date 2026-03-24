/**
 * Shared ERP UI Primitives — shadcn-style reusable building blocks
 * Uses pure MUI + design tokens from theme.js
 */

import { Box, Typography, Paper, Divider } from "@mui/material";

// ─── Page Shell ────────────────────────────────────────────────────────────
export const PageShell = ({ children, sx = {} }) => (
  <Box
    sx={{
      p: { xs: 3, sm: 4, md: 5 },
      minHeight: "100%",
      bgcolor: "#F5F5F7",
      ...sx,
    }}
  >
    {children}
  </Box>
);

// ─── Page Header ───────────────────────────────────────────────────────────
export const PageHeader = ({ title, subtitle, actions, sx = {} }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: { xs: "flex-start", sm: "center" },
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 2,
      mb: 5,
      ...sx,
    }}
  >
    <Box>
      <Typography
        variant="h1"
        sx={{
          fontSize: "2.5rem",
          fontWeight: 700,
          color: "#1D1D1F",
          lineHeight: 1.2,
          letterSpacing: "-0.03em",
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ fontSize: "1.125rem", color: "#86868B", mt: 1, fontWeight: 500 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
    {actions && (
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}
      >
        {actions}
      </Box>
    )}
  </Box>
);

// ─── Card ──────────────────────────────────────────────────────────────────
export const Card = ({ children, sx = {}, noPad = false, hover = false }) => (
  <Paper
    elevation={0}
    sx={{
      bgcolor: "#ffffff",
      border: "1px solid #E5E5E5",
      borderRadius: "24px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
      ...(noPad ? {} : { p: 0 }),
      ...(hover
        ? {
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
            "&:hover": {
              boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
              transform: "translateY(-4px)",
            },
          }
        : {}),
      ...sx,
    }}
  >
    {children}
  </Paper>
);

// ─── Card Header ───────────────────────────────────────────────────────────
export const CardHeader = ({ title, subtitle, icon, actions, sx = {} }) => (
  <Box
    sx={{
      px: 4,
      py: 3,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 1.5,
      borderBottom: "1px solid #F5F5F7",
      ...sx,
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      {icon && (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          {icon}
        </Box>
      )}
      <Box>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "1.25rem",
            color: "#1D1D1F",
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: "0.875rem", color: "#86868B", mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
    {actions && (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        {actions}
      </Box>
    )}
  </Box>
);

// ─── Card Body ─────────────────────────────────────────────────────────────
export const CardBody = ({ children, sx = {} }) => (
  <Box sx={{ p: 4, ...sx }}>{children}</Box>
);

// ─── Section Divider ───────────────────────────────────────────────────────
export const SectionDivider = ({ label, sx = {} }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 2, my: 4, ...sx }}>
    <Divider sx={{ flex: 1, borderColor: "#E5E5E5" }} />
    {label && (
      <Typography
        sx={{
          fontSize: "0.75rem",
          fontWeight: 600,
          textTransform: "none",
          letterSpacing: "0.02em",
          color: "#86868B",
          flexShrink: 0,
        }}
      >
        {label}
      </Typography>
    )}
    <Divider sx={{ flex: 1, borderColor: "#E5E5E5" }} />
  </Box>
);

// ─── Status Badge (pure CSS, no MUI Chip) ─────────────────────────────────
const statusMap = {
  active: { bg: "#EAF9EE", color: "#34C759", border: "transparent" },
  inactive: { bg: "#F5F5F7", color: "#86868B", border: "transparent" },
  pending: { bg: "#FFF9E6", color: "#FFCC00", border: "transparent" },
  error: { bg: "#FFEBEA", color: "#FF3B30", border: "transparent" },
  info: { bg: "#EBF5FF", color: "#0071E3", border: "transparent" },
};

export const StatusBadge = ({ status = "info", label, sx = {} }) => {
  const s = statusMap[status] || statusMap.info;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        px: 1.5,
        py: 0.5,
        borderRadius: "8px",
        fontSize: "0.75rem",
        fontWeight: 600,
        bgcolor: s.bg,
        color: s.color,
        border: s.border !== "transparent" ? `1px solid ${s.border}` : "none",
        ...sx,
      }}
    >
      {label}
    </Box>
  );
};

// ─── Empty State ───────────────────────────────────────────────────────────
export const EmptyState = ({ icon, title, description, action }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      py: 10,
      textAlign: "center",
      gap: 1.5,
    }}
  >
    {icon && (
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: "16px",
          bgcolor: "#F5F5F7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
          color: "#86868B",
        }}
      >
        {icon}
      </Box>
    )}
    <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, color: "#1D1D1F" }}>
      {title}
    </Typography>
    {description && (
      <Typography
        sx={{ fontSize: "1rem", color: "#86868B", maxWidth: 400, lineHeight: 1.5 }}
      >
        {description}
      </Typography>
    )}
    {action && <Box sx={{ mt: 3 }}>{action}</Box>}
  </Box>
);

// ─── Table Toolbar ─────────────────────────────────────────────────────────
export const TableToolbar = ({ children, sx = {} }) => (
  <Box
    sx={{
      px: 4,
      py: 2.5,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 2,
      borderBottom: "1px solid #F5F5F7",
      bgcolor: "#ffffff",
      ...sx,
    }}
  >
    {children}
  </Box>
);

