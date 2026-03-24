import { useEffect } from "react";
import {
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Grid,
  Tooltip,
  Typography,
  LinearProgress,
  IconButton,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { getallprojectsaction } from "../../Redux/Action/projectActions";
import { useNavigate } from "react-router-dom";
import ProjectFilter from "../../Components/ProjectFilter/ProjectFilter";
import { Add, FolderOpenOutlined, EditOutlined } from "@mui/icons-material";
import {
  PageShell,
  PageHeader,
  Card,
  CardBody,
  StatusBadge,
  EmptyState,
} from "../../Components/UI";
import { AttachmentOutlined } from "@mui/icons-material";

const isEndingSoon = (endDate) => {
  if (!endDate || !dayjs(endDate).isValid()) return false;
  const now = dayjs();
  const end = dayjs(endDate);
  return end.diff(now, "hour") <= 48 && end.isAfter(now);
};

const priorityConfig = {
  HIGH: { label: "High", bg: "#FFEBEA", color: "#FF3B30" },
  MEDIUM: { label: "Medium", bg: "#FFF9E6", color: "#FFCC00" },
  LOW: { label: "Low", bg: "#EAF9EE", color: "#34C759" },
};

// ─── Project Card ──────────────────────────────────────────────────────────
const ProjectCard = ({ project, onClick }) => {
  const endingSoon = isEndingSoon(project.enddate);
  const priorityCfg = priorityConfig[project.priority] || {
    label: project.priority || "N/A",
    bg: "#F5F5F7",
    color: "#86868B",
  };

  const totalTasks = project.tasks?.length || 0;
  const doneTasks =
    project.tasks?.filter((t) => t.status === "DONE" || t.status === "CLOSED")
      .length || 0;
  const progress = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const allAssignees = new Map();
  project.tasks?.forEach((task) => {
    task.userTasks?.forEach(({ userId, user }) => {
      if (user && userId && !allAssignees.has(userId))
        allAssignees.set(userId, user);
    });
  });
  const assignees = Array.from(allAssignees.values());

  return (
    <Card
      hover
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        overflow: "hidden",
        ...(endingSoon && {
          borderColor: "#FF9500",
          boxShadow: "0 8px 32px rgba(255,149,0,0.12)",
        }),
      }}
      onClick={onClick}
    >
      <CardBody
        sx={{ display: "flex", flexDirection: "column", flex: 1, p: 4 }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <Box
              sx={{
                display: "inline-flex",
                px: 1.5,
                py: 0.5,
                borderRadius: "8px",
                bgcolor: priorityCfg.bg,
                color: priorityCfg.color,
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.02em",
              }}
            >
              {priorityCfg.label}
            </Box>
            {endingSoon && (
              <StatusBadge 
                status="error" 
                label="Ending Soon" 
                sx={{ bgcolor: "#FFF9E6", color: "#FF9500" }} 
              />
            )}
          </Box>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            sx={{
              bgcolor: "rgba(0,113,227,0.05)",
              color: "#0071E3",
              "&:hover": {
                bgcolor: "#0071E3",
                color: "#FFFFFF",
              },
              transition: "all 0.2s ease",
            }}
          >
            <EditOutlined fontSize="small" />
          </IconButton>
        </Box>

        {/* Project name */}
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.25rem",
            color: "#1D1D1F",
            mb: 1,
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
          }}
        >
          {project.name || "Untitled Project"}
        </Typography>

        {/* Category */}
        {project.category?.name && (
          <Box
            sx={{
              display: "inline-flex",
              px: 1.25,
              py: 0.25,
              borderRadius: "6px",
              bgcolor: "rgba(0,113,227,0.08)",
              color: "#0071E3",
              fontSize: "0.6875rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              mb: 2.5,
              alignSelf: "flex-start",
            }}
          >
            {project.category.name}
          </Box>
        )}

        {/* Description */}
        <Typography
          sx={{
            fontSize: "0.9375rem",
            color: "#6E6E73",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            mb: 3,
            flex: 1,
          }}
        >
          {project.description || "No description provided."}
        </Typography>

        {/* ── Bottom section ─────────────────────────────────────── */}
        <Box
          sx={{
            borderTop: "1px solid #F5F5F7",
            pt: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Dates */}
          <Box sx={{ display: "flex", gap: 4 }}>
            <Box>
              <Typography
                sx={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "#86868B",
                  mb: 0.5,
                }}
              >
                Commenced
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  color: "#1D1D1F",
                  fontWeight: 600,
                }}
              >
                {project.startdate
                  ? dayjs(project.startdate).format("MMM D, YYYY")
                  : "—"}
              </Typography>
            </Box>
            <Box>
              <Typography
                sx={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "#86868B",
                  mb: 0.5,
                }}
              >
                Deadline
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: endingSoon ? "#FF9500" : "#1D1D1F",
                }}
              >
                {project.enddate
                  ? dayjs(project.enddate).format("MMM D, YYYY")
                  : "—"}
              </Typography>
            </Box>
          </Box>

          {/* Task progress */}
          {totalTasks > 0 && (
            <Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Typography sx={{ fontSize: "0.8125rem", color: "#86868B", fontWeight: 500 }}>
                  Completion Status
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    color: "#1D1D1F",
                  }}
                >
                  {progress}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: "#F5F5F7",
                  "& .MuiLinearProgress-bar": {
                    bgcolor: progress === 100 ? "#34C759" : "#0071E3",
                    borderRadius: 3,
                  },
                }}
              />
            </Box>
          )}

          {/* Documents Indicator */}
          {project.documents?.length > 0 && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                bgcolor: "rgba(0,113,227,0.04)",
                p: 1.5,
                borderRadius: "12px",
                border: "1px solid rgba(0,113,227,0.08)",
              }}
            >
              <AttachmentOutlined sx={{ fontSize: 18, color: "#0071E3" }} />
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {project.documents.map((d, i) => (
                  <Typography
                    key={d.id || i}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (d.document) window.open(d.document, "_blank");
                    }}
                    sx={{
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "#0071E3",
                      bgcolor: "rgba(0,113,227,0.06)",
                      px: 1,
                      py: 0.25,
                      borderRadius: "6px",
                      "&:hover": {
                        bgcolor: "#0071E3",
                        color: "#FFFFFF",
                        textDecoration: "underline",
                      },
                      transition: "all 0.15s ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {d.document?.split("/").pop()}
                  </Typography>
                ))}
              </Box>
            </Box>
          )}

          {/* Assignees */}
          {assignees.length > 0 && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography sx={{ fontSize: "0.8125rem", color: "#86868B", fontWeight: 500 }}>
                Active Team
              </Typography>
              <AvatarGroup 
                max={5}
                sx={{
                  "& .MuiAvatar-root": {
                    width: 28,
                    height: 28,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    border: "2px solid #ffffff",
                  }
                }}
              >
                {assignees.map((user) => (
                  <Tooltip key={user.id} title={user.fullName}>
                    <Avatar
                      sx={{
                        bgcolor: "#F5F5F7",
                        color: "#1D1D1F",
                        border: "1px solid #E5E5E5 !important",
                      }}
                    >
                      {user.fullName?.[0] || "U"}
                    </Avatar>
                  </Tooltip>
                ))}
              </AvatarGroup>
            </Box>
          )}
        </Box>
      </CardBody>
    </Card>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────
const ProjectCardsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const projects = useSelector((state) => state.project.project?.data || []);

  useEffect(() => {
    dispatch(getallprojectsaction());
  }, [dispatch]);

  return (
    <PageShell>
      <PageHeader
        title="Projects"
        subtitle={`Oversee and manage ${projects.length} development workflows.`}
        actions={
          <Button
            id="add-project-btn"
            variant="contained"
            disableElevation
            startIcon={<Add sx={{ fontSize: 20 }} />}
            onClick={() => navigate("/addproject")}
            sx={{ 
              bgcolor: "#0071E3", 
              borderRadius: "10px",
              px: 3,
              "&:hover": { bgcolor: "#0077ED" } 
            }}
          >
            Add Project
          </Button>
        }
      />

      {/* Filters */}
      <Box sx={{ mb: 4 }}>
        <ProjectFilter />
      </Box>

      {/* Cards */}
      {projects.length > 0 ? (
        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid
              item
              xs={12}
              sm={6}
              lg={4}
              xl={3}
              key={project.id}
              sx={{ display: "flex" }}
            >
              <Box sx={{ width: "100%" }}>
                <ProjectCard
                  project={project}
                  onClick={() =>
                    navigate("/addproject", { state: { id: project.id } })
                  }
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Card sx={{ p: 4 }}>
          <EmptyState
            icon={<FolderOpenOutlined sx={{ fontSize: 32 }} />}
            title="No projects found"
            description="Initiate your first architectural or clinical project to start tracking progress."
            action={
              <Button
                variant="contained"
                disableElevation
                startIcon={<Add />}
                onClick={() => navigate("/addproject")}
                sx={{ bgcolor: "#0071E3", borderRadius: "10px", px: 4 }}
              >
                Create Project
              </Button>
            }
          />
        </Card>
      )}
    </PageShell>
  );
};


export default ProjectCardsPage;
