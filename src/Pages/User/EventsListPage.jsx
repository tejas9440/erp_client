import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  Chip,
  Button,
  Grid,
  Avatar,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getalleventsAction } from "../../Redux/Action/projectActions";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import TaskTableWithPDF from "../../Components/TaskTableWithPDF/TaskTableWithPDF";
import {
  PageShell,
  PageHeader,
  Card,
  CardHeader,
  CardBody,
  StatusBadge,
  EmptyState,
} from "../../Components/UI";

const SERVER_URL = "https://kary-api.visioninformatics.in";

const getDocumentUrl = (doc) => {
  if (!doc) return "#";
  if (doc.startsWith("http")) return doc;
  return `${SERVER_URL}/uploads/${doc.split("/").pop()}`;
};

const getFileExtension = (url) => url?.split(".").pop()?.toLowerCase();

// ─── Event Card ────────────────────────────────────────────────────────────
const EventCard = ({ event, onEdit, onView }) => {
  const start = new Date(event.startdate);
  const end = new Date(event.enddate);
  const now = new Date();
  const isUpcoming = start > now;
  const isOngoing = start <= now && end >= now;

  return (
    <Card
      hover
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        "&:hover .event-actions": { opacity: 1, transform: "translateY(0)" },
      }}
    >
      <CardBody sx={{ display: "flex", flexDirection: "column", flex: 1, p: 4 }}>
        {/* Top row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <StatusBadge
            status={isOngoing ? "active" : isUpcoming ? "info" : "inactive"}
            label={isOngoing ? "Ongoing" : isUpcoming ? "Upcoming" : "Past"}
          />
          <Box
            className="event-actions"
            sx={{
              display: "flex",
              gap: 1,
              opacity: 0,
              transform: "translateY(4px)",
              transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
            }}
          >
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(event);
                }}
                sx={{
                  color: "#86868B",
                  bgcolor: "#F5F5F7",
                  "&:hover": { color: "#0071E3", bgcolor: "#EBF5FF" },
                  width: 32,
                  height: 32,
                }}
              >
                <EditIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="View Details">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onView(event);
                }}
                sx={{
                  color: "#86868B",
                  bgcolor: "#F5F5F7",
                  "&:hover": { color: "#0071E3", bgcolor: "#EBF5FF" },
                  width: 32,
                  height: 32,
                }}
              >
                <VisibilityIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Event name */}
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.125rem",
            color: "#1D1D1F",
            mb: 1.5,
            lineHeight: 1.4,
            letterSpacing: "-0.01em",
          }}
        >
          {event.name}
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            fontSize: "0.9375rem",
            color: "#6E6E73",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            flex: 1,
            mb: 3,
          }}
        >
          {event.description || "No description provided."}
        </Typography>

        {/* Meta */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            borderTop: "1px solid #F5F5F7",
            pt: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <CalendarTodayOutlinedIcon
              sx={{ fontSize: 16, color: "#86868B" }}
            />
            <Typography sx={{ fontSize: "0.875rem", color: "#6E6E73", fontWeight: 500 }}>
              {start.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} ·{" "}
              {start.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar
              sx={{
                width: 20,
                height: 20,
                fontSize: "0.625rem",
                bgcolor: "#F5F5F7",
                color: "#1D1D1F",
                border: "1px solid #E5E5E5",
              }}
            >
              {event.projectmanager?.fullName?.[0] || "?"}
            </Avatar>
            <Typography sx={{ fontSize: "0.875rem", color: "#6E6E73", fontWeight: 500 }}>
              {event.projectmanager?.fullName || "No Manager"}
            </Typography>
          </Box>
        </Box>
      </CardBody>
    </Card>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────
const EventsListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { events, loading } = useSelector((state) => state.event);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [previewDoc, setPreviewDoc] = useState({ url: null, type: null });

  useEffect(() => {
    dispatch(getalleventsAction());
  }, [dispatch]);

  const handleDownload = async (url, filename) => {
    try {
      const res = await fetch(url, { mode: "cors" });
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename || "file";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="#F5F5F7"
      >
        <CircularProgress sx={{ color: "#0071E3" }} />
      </Box>
    );

  return (
    <PageShell>
      <PageHeader
        title="Events"
        subtitle={`${events?.data?.length || 0} event${events?.data?.length !== 1 ? "s" : ""} scheduled this quarter.`}
        actions={
          <Button
            id="add-event-btn"
            variant="contained"
            disableElevation
            startIcon={<AddIcon sx={{ fontSize: 20 }} />}
            onClick={() => navigate("/event")}
            sx={{ 
              bgcolor: "#0071E3", 
              borderRadius: "10px",
              px: 3,
              "&:hover": { bgcolor: "#0077ED" } 
            }}
          >
            Add Event
          </Button>
        }
      />

      {/* ── Event Cards Grid ─────────────────────────────────────────── */}
      {events?.data?.length ? (
        <Grid container spacing={3}>
          {events.data.map((event) => (
            <Grid
              item
              xs={12}
              sm={6}
              lg={4}
              key={event.id}
              sx={{ display: "flex" }}
            >
              <Box sx={{ width: "100%" }}>
                <EventCard
                  event={event}
                  onEdit={(e) => navigate("/event", { state: { id: e.id } })}
                  onView={(e) => setSelectedEvent(e)}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Card sx={{ p: 4 }}>
          <EmptyState
            icon={<EventNoteOutlinedIcon sx={{ fontSize: 32 }} />}
            title="No events yet"
            description="Organize school activities, medical camps, or special celebrations. All your events will appear here."
            action={
              <Button
                variant="contained"
                disableElevation
                startIcon={<AddIcon />}
                onClick={() => navigate("/event")}
                sx={{ bgcolor: "#0071E3", borderRadius: "10px", px: 4 }}
              >
                Create Event
              </Button>
            }
          />
        </Card>
      )}

      {/* ── Event Detail Dialog ──────────────────────────────────────── */}
      <Dialog
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        fullWidth
        maxWidth="md"
        BackdropProps={{
          sx: { backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)" },
        }}
        PaperProps={{
          sx: {
            borderRadius: "24px",
            bgcolor: "#ffffff",
            border: "1px solid #E5E5E5",
            boxShadow: "0 20px 64px rgba(0,0,0,0.15)",
            overflow: "hidden"
          },
        }}
      >
        {selectedEvent && (
          <>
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
              <Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "#1D1D1F",
                    letterSpacing: "-0.01em"
                  }}
                >
                  {selectedEvent.name}
                </Typography>
                <Typography
                  sx={{ fontSize: "0.875rem", color: "#86868B", mt: 0.5 }}
                >
                  Event Details & Schedule
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <TaskTableWithPDF
                  selectedEvent={selectedEvent?.tasks}
                  name={selectedEvent.name}
                />
                <IconButton
                  onClick={() => {
                    setSelectedEvent(null);
                    dispatch(getalleventsAction());
                  }}
                  size="small"
                  sx={{ color: "#86868B", "&:hover": { bgcolor: "#F5F5F7" } }}
                >
                  <CloseIcon sx={{ fontSize: 24 }} />
                </IconButton>
              </Box>
            </Box>

            <DialogContent sx={{ p: 4, bgcolor: '#ffffff' }}>
              {/* Description */}
              <Box sx={{ mb: 5 }}>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: "#86868B",
                    mb: 1.5,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Project Brief & Scope
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1.0625rem",
                    color: "#1D1D1F",
                    lineHeight: 1.7,
                    fontWeight: 500
                  }}
                >
                  {selectedEvent.description || "Establish strategic objectives for this initiative."}
                </Typography>
              </Box>

              {/* Meta row */}
              <Grid container spacing={2} sx={{ mb: 5 }}>
                {[
                  {
                    label: "Operational Start",
                    value: new Date(selectedEvent.startdate).toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit", hour12: true },
                    ),
                    icon: <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                  },
                  {
                    label: "Operational End",
                    value: new Date(selectedEvent.enddate).toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit", hour12: true },
                    ),
                    icon: <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                  },
                  {
                    label: "Clinical Lead",
                    value: selectedEvent.projectmanager?.fullName || "Not Assigned",
                    icon: <AccountCircleOutlinedIcon sx={{ fontSize: 16 }} />
                  },
                ].map(({ label, value, icon }) => (
                  <Grid item xs={12} sm={4} key={label}>
                    <Box sx={{ 
                        p: 2.5, 
                        bgcolor: "#F5F5F7", 
                        borderRadius: "16px",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5
                      }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                        {React.cloneElement(icon, { sx: { fontSize: 14, color: "#86868B" } })}
                        <Typography
                          sx={{
                            fontSize: "0.6875rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            color: "#86868B",
                          }}
                        >
                          {label}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "0.9375rem",
                          fontWeight: 700,
                          color: "#1D1D1F",
                        }}
                      >
                        {value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Documents */}
              {selectedEvent.documents?.length > 0 && (
                <Box mb={5}>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "#86868B",
                      mb: 2.5,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Institutional Assets ({selectedEvent.documents.length})
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                    {selectedEvent.documents.map((doc) => {
                      const url = getDocumentUrl(doc.document);
                      const ext = getFileExtension(url);
                      const isPDF = ext === "pdf";
                      const isImage = ["jpg", "jpeg", "png", "gif"].includes(
                        ext,
                      );
                      const filename = doc.document.split("/").pop();
                      return (
                        <Box
                          key={doc.id}
                          sx={{
                            width: 140,
                            p: 2.5,
                            borderRadius: "20px",
                            bgcolor: "#ffffff",
                            border: "1px solid #E5E5E5",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 1.5,
                            transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                            "&:hover": { 
                              borderColor: "#0071E3", 
                              boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                              transform: "translateY(-2px)"
                            }
                          }}
                        >
                          <Box sx={{ 
                              width: 48, 
                              height: 48, 
                              borderRadius: "12px", 
                              bgcolor: "#F5F5F7", 
                              display: "flex", 
                              alignItems: "center", 
                              justifyContent: "center",
                              mb: 0.5
                            }}>
                            {isPDF ? (
                              <PictureAsPdfIcon
                                sx={{ fontSize: 28, color: "#FF3B30" }}
                              />
                            ) : isImage ? (
                              <ImageOutlinedIcon
                                sx={{ fontSize: 28, color: "#0071E3" }}
                              />
                            ) : (
                              <DownloadIcon
                                sx={{ fontSize: 28, color: "#86868B" }}
                              />
                            )}
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "0.75rem",
                              color: "#1D1D1F",
                              fontWeight: 700,
                              textAlign: "center",
                              wordBreak: "break-all",
                              lineHeight: 1.4,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              height: 34
                            }}
                          >
                            {filename}
                          </Typography>
                          <Box sx={{ display: "flex", gap: 1, mt: 1, width: "100%" }}>
                            {(isPDF || isImage) && (
                              <IconButton
                                size="small"
                                onClick={() =>
                                  setPreviewDoc({ url, type: ext })
                                }
                                sx={{ 
                                  color: "#0071E3", 
                                  flex: 1,
                                  bgcolor: "rgba(0,113,227,0.05)",
                                  borderRadius: "8px",
                                  "&:hover": { bgcolor: "rgba(0,113,227,0.1)" }
                                }}
                              >
                                <VisibilityIcon sx={{ fontSize: 16 }} />
                              </IconButton>
                            )}
                            <IconButton
                              size="small"
                              onClick={() => handleDownload(url, filename)}
                              sx={{ 
                                color: "#86868B", 
                                flex: 1,
                                bgcolor: "#F5F5F7",
                                borderRadius: "8px",
                                "&:hover": { bgcolor: "#E8E8ED" }
                              }}
                            >
                              <DownloadIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}

              {/* Tasks */}
              {selectedEvent.tasks?.length > 0 && (
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "#86868B",
                      mb: 2.5,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Strategic Milestones ({selectedEvent.tasks.length})
                  </Typography>
                  <Grid container spacing={2.5}>
                    {selectedEvent.tasks.map((task) => (
                      <Grid item xs={12} sm={6} key={task.id}>
                        <Box
                          sx={{
                            p: 3,
                            borderRadius: "20px",
                            bgcolor: "#ffffff",
                            border: "1px solid #F5F5F7",
                            height: "100%",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                            transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                            "&:hover": { 
                              borderColor: "#E5E5E5", 
                              boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
                              transform: "translateY(-1px)"
                            }
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              mb: 2,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "1rem",
                                fontWeight: 700,
                                color: "#1D1D1F",
                                lineHeight: 1.4,
                                letterSpacing: "-0.01em"
                              }}
                            >
                              {task.taskName}
                            </Typography>
                            <StatusBadge
                              status={task.priority === "High" ? "error" : "info"}
                              label={task.priority}
                              sx={{ fontSize: "0.625rem", py: 0.25, px: 1, fontWeight: 700 }}
                            />
                          </Box>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 3 }}>
                            <Box sx={{ 
                                display: "flex", 
                                alignItems: "center", 
                                gap: 0.75, 
                                px: 1.25, 
                                py: 0.5, 
                                bgcolor: "#F5F5F7", 
                                borderRadius: "8px" 
                              }}>
                              <CalendarTodayOutlinedIcon sx={{ fontSize: 12, color: "#86868B" }} />
                              <Typography
                                sx={{ fontSize: "0.75rem", color: "#6E6E73", fontWeight: 700 }}
                              >
                                {dayjs(task.dueDate).format("MMM D, YYYY")}
                              </Typography>
                            </Box>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              pt: 2,
                              borderTop: "1px solid #F5F5F7"
                            }}
                          >
                            <Typography sx={{ fontSize: "0.75rem", color: "#86868B", fontWeight: 600 }}>Delegated to</Typography>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <AvatarGroup 
                                max={3}
                                sx={{
                                  "& .MuiAvatar-root": {
                                    width: 28,
                                    height: 28,
                                    fontSize: "0.75rem",
                                    fontWeight: 700,
                                    border: "2px solid #ffffff",
                                  }
                                }}
                              >
                                {task.assignedUsers?.map((u, idx) => (
                                  <Tooltip key={idx} title={u.fullName}>
                                    <Avatar
                                      sx={{
                                        bgcolor: "#F5F5F7",
                                        color: "#0071E3",
                                        fontWeight: 800,
                                      }}
                                    >
                                      {u.fullName?.[0]}
                                    </Avatar>
                                  </Tooltip>
                                ))}
                              </AvatarGroup>
                            </Box>
                          </Box>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </DialogContent>
          </>
        )}
      </Dialog>

      {/* ── Doc Preview Dialog ───────────────────────────────────────── */}
      <Dialog
        open={!!previewDoc.url}
        onClose={() => setPreviewDoc({ url: null, type: null })}
        fullWidth
        maxWidth="lg"
        BackdropProps={{
          sx: { backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(15px)" },
        }}
        PaperProps={{ sx: { borderRadius: "24px", height: "90vh", overflow: "hidden" } }}
      >
        <Box
          sx={{
            px: 4,
            py: 2.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #F5F5F7",
          }}
        >
          <Typography sx={{ fontWeight: 700, color: "#1D1D1F" }}>
            Asset Preview
          </Typography>
          <IconButton
            size="small"
            onClick={() => setPreviewDoc({ url: null, type: null })}
            sx={{ color: "#86868B", "&:hover": { bgcolor: "#F5F5F7" } }}
          >
            <CloseIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>
        <DialogContent sx={{ p: 0, display: "flex", justifyContent: "center", bgcolor: "#F5F5F7" }}>
          {previewDoc.type === "pdf" ? (
            <iframe
              src={previewDoc.url}
              title="PDF Preview"
              width="100%"
              height="100%"
              style={{ border: "none" }}
            />
          ) : (
            <img
              src={previewDoc.url}
              alt="Preview"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
};


export default EventsListPage;
