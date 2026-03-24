import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Typography,
  IconButton,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Edit, Delete, Add } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { getfacultiesAction } from "../../Redux/Action/supportDataAction";
import {
  fetchTimetable,
  deleteTimetableSlot,
} from "../../Redux/Slice/TimetableSlice";
import Timetable from "../../Components/Timetable/Timetable";
import TimetableDialogForm from "../../Components/TimetableDialogForm/TimetableDialogForm";
import {
  PageShell,
  PageHeader,
  Card,
  CardHeader,
  CardBody,
} from "../../Components/UI";

const TimetablePage = () => {
  const dispatch = useDispatch();
  const { data: slots, loading } = useSelector((state) => state.timetable);

  const [open, setopen] = useState(false);
  const [editSlot, setEditSlot] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    dispatch(getfacultiesAction());
    dispatch(fetchTimetable());
  }, [dispatch]);

  const today = new Date();
  const dates = Array.from({ length: 2 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d.toISOString().split("T")[0];
  });

  const handleEdit = (slot) => {
    setEditSlot(slot);
    setopen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setConfirmDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await dispatch(deleteTimetableSlot(deleteId)).unwrap();
      dispatch(fetchTimetable());
      setSnackbar({
        open: true,
        message: "Slot successfully removed",
        severity: "success",
      });
    } catch (err) {
      console.error("Delete failed:", err);
      setSnackbar({
        open: true,
        message: "Unable to remove this slot",
        severity: "error",
      });
    } finally {
      setConfirmDialogOpen(false);
      setDeleteId(null);
    }
  };

  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  return (
    <PageShell>
      <PageHeader
        title="Schedule"
        subtitle="Organize academic sessions and maximize clinical productivity."
        actions={
          <Button
            id="add-slot-btn"
            variant="contained"
            disableElevation
            startIcon={<Add sx={{ fontSize: 20 }} />}
            onClick={() => {
              setEditSlot(null);
              setopen(true);
            }}
            sx={{ 
              bgcolor: "#0071E3", 
              borderRadius: "10px",
              px: 3,
              "&:hover": { bgcolor: "#0077ED" } 
            }}
          >
            New Slot
          </Button>
        }
      />

      <Box sx={{ mb: 6 }}>
        {dates?.map((date, index) => (
          <Timetable
            key={date}
            data={slots}
            defaultDate={date}
            showHeaderAndFilter={index === 0}
            open={open}
            setopen={(val) => {
              setopen(val);
              if (!val) setEditSlot(null);
            }}
          />
        ))}
      </Box>

      <Card>
        <CardHeader 
          title="All Time Slots" 
          subtitle="A comprehensive list of all scheduled academic activities."
        />
        <CardBody sx={{ p: 0 }}>
          <TableContainer>
            {loading ? (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 12,
                  gap: 2
                }}
              >
                <CircularProgress size={32} sx={{ color: "#0071E3" }} />
                <Typography sx={{ color: "#86868B", fontWeight: 500 }}>
                  Retrieving schedule...
                </Typography>
              </Box>
            ) : (
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F5F5F7" }}>
                    {[
                      "Date",
                      "Class",
                      "Subject",
                      "Time Range",
                      "Faculty",
                      "Topic",
                      "Actions"
                    ].map((head) => (
                      <TableCell
                        key={head}
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.8125rem",
                          color: "#1D1D1F",
                          borderBottom: "1px solid #E5E5E5",
                          py: 2
                        }}
                      >
                        {head}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {slots?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} sx={{ textAlign: "center", py: 8 }}>
                        <Typography sx={{ color: "#86868B", mb: 2 }}>
                          No scheduled slots found.
                        </Typography>
                        <Button
                          variant="outlined"
                          onClick={() => setopen(true)}
                          sx={{ borderRadius: "8px", borderColor: "#E5E5E5", color: "#1D1D1F" }}
                        >
                          Add Your First Slot
                        </Button>
                      </TableCell>
                    </TableRow>
                  ) : (
                    slots?.map((slot, index) => (
                      <TableRow
                        key={slot?.id}
                        sx={{
                          "&:hover": { bgcolor: "rgba(0,113,227,0.02)" },
                          transition: "background 0.2s ease"
                        }}
                      >
                        <TableCell sx={{ color: "#1D1D1F", fontWeight: 500, borderBottom: "1px solid #F5F5F7" }}>
                          {slot.date?.split("T")[0] || "—"}
                        </TableCell>
                        <TableCell sx={{ color: "#424245", borderBottom: "1px solid #F5F5F7" }}>
                          {slot.className || "—"}
                        </TableCell>
                        <TableCell sx={{ color: "#424245", fontWeight: 600, borderBottom: "1px solid #F5F5F7" }}>
                          {slot.subject || "—"}
                        </TableCell>
                        <TableCell sx={{ color: "#424245", borderBottom: "1px solid #F5F5F7" }}>
                          {slot?.startTime && slot?.endTime
                            ? `${slot.startTime} – ${slot.endTime}`
                            : "—"}
                        </TableCell>
                        <TableCell sx={{ color: "#424245", borderBottom: "1px solid #F5F5F7" }}>
                          {slot?.faculty?.fullName || "—"}
                        </TableCell>
                        <TableCell sx={{ color: "#86868B", fontSize: "0.875rem", borderBottom: "1px solid #F5F5F7" }}>
                          {slot?.description || "—"}
                        </TableCell>
                        <TableCell sx={{ borderBottom: "1px solid #F5F5F7" }}>
                          <Box sx={{ display: "flex", gap: 0.5 }}>
                            <IconButton 
                              onClick={() => handleEdit(slot)}
                              size="small"
                              sx={{ color: "#0071E3", bgcolor: "rgba(0,113,227,0.05)", "&:hover": { bgcolor: "rgba(0,113,227,0.12)" } }}
                            >
                              <Edit sx={{ fontSize: 18 }} />
                            </IconButton>
                            <IconButton 
                              onClick={() => handleDeleteClick(slot?.id)}
                              size="small"
                              sx={{ color: "#FF3B30", bgcolor: "rgba(255,59,48,0.05)", "&:hover": { bgcolor: "rgba(255,59,48,0.12)" } }}
                            >
                              <Delete sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </TableContainer>
        </CardBody>
      </Card>

      {/* Timetable Form Dialog */}
      <TimetableDialogForm
        open={open}
        setopen={(val) => {
          setopen(val);
          if (!val) setEditSlot(null);
        }}
        editSlot={editSlot}
        setEditSlot={setEditSlot}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        BackdropProps={{
          sx: { backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)" },
        }}
        PaperProps={{
          sx: { borderRadius: "20px", p: 2 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#1D1D1F", pb: 1 }}>Confirm Deletion</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#6E6E73", fontSize: "0.9375rem" }}>
            This action will permanently remove this slot from the schedule. This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button 
            onClick={() => setConfirmDialogOpen(false)} 
            sx={{ color: "#1D1D1F", fontWeight: 600, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            autoFocus
            variant="contained"
            disableElevation
            color="error"
            sx={{ borderRadius: "8px", textTransform: "none", bgcolor: "#FF3B30", px: 3 }}
          >
            Delete Slot
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar?.severity}
          variant="filled"
          sx={{ 
            borderRadius: "12px", 
            bgcolor: snackbar.severity === "success" ? "#34C759" : "#FF3B30",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
          }}
        >
          {snackbar?.message}
        </Alert>
      </Snackbar>
    </PageShell>
  );
};


export default TimetablePage;
