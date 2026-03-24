import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TableContainer,
  Chip,
  Tooltip,
} from "@mui/material";
import { Edit, Delete, Add, BeachAccess } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  getHolidayAction,
  deleteHolidayAction,
} from "../../Redux/Action/holidayActions";
import {
  PageShell,
  PageHeader,
  Card,
  EmptyState,
  StatusBadge,
} from "../../Components/UI";

const ShowHolidaysPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const holidays = useSelector((state) => state.holiday?.holidays?.data || []);
  const { role } = useSelector((state) => (state.auth.user || state.auth));

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedHoliday, setSelectedHoliday] = useState(null);

  useEffect(() => {
    dispatch(getHolidayAction());
  }, [dispatch]);

  const handleDeleteClick = (h) => {
    setSelectedHoliday(h);
    setDeleteDialogOpen(true);
  };
  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedHoliday(null);
  };
  const handleEdit = (h) => navigate("create", { state: h });

  const handleDeleteConfirm = () => {
    if (!selectedHoliday) return;
    dispatch(deleteHolidayAction(selectedHoliday.id))
      .unwrap()
      .then(() => {
        handleDeleteCancel();
        dispatch(getHolidayAction());
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  // ── decide holiday type label
  const getHolidayType = (h) => {
    const days = parseInt(h.totaldays, 10);
    if (days === 1) return { label: "One Day", status: "info" };
    if (days <= 3) return { label: "Mid-Term", status: "pending" };
    return { label: "Vacation", status: "active" };
  };

  return (
    <PageShell>
      <PageHeader
        title="Institutional Holidays"
        subtitle={`Viewing ${holidays.length} scheduled break${holidays.length !== 1 ? "s" : ""} for the current academic year.`}
        actions={
          role === "admin" && (
            <Button
              id="add-holiday-btn"
              variant="contained"
              disableElevation
              startIcon={<Add sx={{ fontSize: 20 }} />}
              onClick={() => navigate("create")}
              sx={{ 
                bgcolor: "#0071E3", 
                borderRadius: "10px",
                px: 3,
                "&:hover": { bgcolor: "#0077ED" } 
              }}
            >
              Add Holiday
            </Button>
          )
        }
      />

      {/* ── Table Card ─────────────────────────────────────────────── */}
      <Card sx={{ p: 0, overflow: "hidden" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F5F5F7" }}>
                <TableCell sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>Name of Occasion</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>From Date</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>To Date</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>Duration</TableCell>
                {role === "admin" && (
                  <TableCell align="center" sx={{ fontWeight: 700, fontSize: "0.8125rem", color: "#1D1D1F", py: 2.5 }}>Manage</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {holidays.length ? (
                holidays.map((holiday) => {
                  const { label, status } = getHolidayType(holiday);
                  return (
                    <TableRow 
                      key={holiday.id}
                      sx={{ "&:hover": { bgcolor: "rgba(0,113,227,0.02)" }, transition: "background 0.2s ease" }}
                    >
                      <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                        <Typography
                          sx={{
                            fontSize: "0.9375rem",
                            fontWeight: 600,
                            color: "#1D1D1F",
                          }}
                        >
                          {holiday.name}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                        <StatusBadge
                          status={status === "active" ? "active" : status === "pending" ? "info" : "inactive"}
                          label={label}
                        />
                      </TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                        <Typography
                          sx={{ fontSize: "0.875rem", color: "#424245" }}
                        >
                          {new Date(holiday.startdate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                        <Typography
                          sx={{ fontSize: "0.875rem", color: "#424245" }}
                        >
                          {new Date(holiday.enddate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                        <Typography
                          sx={{
                            fontSize: "0.875rem",
                            fontWeight: 700,
                            color: "#0071E3",
                          }}
                        >
                          {holiday.totaldays} {holiday.totaldays === 1 ? 'day' : 'days'}
                        </Typography>
                      </TableCell>
                      {role === "admin" && (
                        <TableCell align="center" sx={{ borderBottom: "1px solid #F5F5F7" }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              gap: 1,
                            }}
                          >
                            <IconButton
                              size="small"
                              onClick={() => handleEdit(holiday)}
                              sx={{
                                color: "#0071E3",
                                bgcolor: "rgba(0,113,227,0.05)",
                                "&:hover": { bgcolor: "rgba(0,113,227,0.12)" },
                                width: 32,
                                height: 32,
                              }}
                            >
                              <Edit sx={{ fontSize: 18 }} />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => handleDeleteClick(holiday)}
                              sx={{
                                color: "#FF3B30",
                                bgcolor: "rgba(255,59,48,0.05)",
                                "&:hover": { bgcolor: "rgba(255,59,48,0.12)" },
                                width: 32,
                                height: 32,
                              }}
                            >
                              <Delete sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={role === "admin" ? 6 : 5}
                    sx={{ border: "none", py: 8 }}
                  >
                    <EmptyState
                      icon={<BeachAccess sx={{ fontSize: 32, color: "#86868B" }} />}
                      title="No upcoming holidays"
                      description="The institutional calendar is currently active with no scheduled breaks. Add holidays to update the team."
                      action={
                        role === "admin" && (
                          <Button 
                            variant="outlined" 
                            onClick={() => navigate("create")}
                            sx={{ borderRadius: "8px", borderColor: "#E5E5E5", color: "#1D1D1F" }}
                          >
                            Add Break
                          </Button>
                        )
                      }
                    />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* ── Delete Dialog ──────────────────────────────────────────── */}
      <Dialog 
        open={deleteDialogOpen} 
        onClose={handleDeleteCancel}
        BackdropProps={{
          sx: { backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)" },
        }}
        PaperProps={{
          sx: { borderRadius: "20px", p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, px: 3, pt: 3 }}>Delete Occasion?</DialogTitle>
        <DialogContent sx={{ px: 3 }}>
          <Typography sx={{ color: "#6E6E73", fontSize: "0.9375rem" }}>
            Are you sure you want to remove <strong>"{selectedHoliday?.name}"</strong> from the holiday calendar?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button 
            onClick={handleDeleteCancel}
            sx={{ color: "#1D1D1F", fontWeight: 600, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            id="confirm-delete-holiday-btn"
            variant="contained"
            disableElevation
            color="error"
            onClick={handleDeleteConfirm}
            sx={{ borderRadius: "8px", textTransform: "none", bgcolor: "#FF3B30", px: 3 }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </PageShell>
  );
};


export default ShowHolidaysPage;
