import React, { useState, useEffect } from "react";
import {
  Drawer,
  Box,
  TextField,
  Button,
  Divider,
  Snackbar,
  IconButton,
  MenuItem,
  Alert,
  Autocomplete,
  Typography,
  Stack,
  Grid,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import {
  AddCircleOutline,
  DeleteOutline,
  ScheduleOutlined,
  SchoolOutlined,
  PersonOutline,
  TopicOutlined,
  AccessTimeOutlined,
  CloseOutlined,
  SaveOutlined,
} from "@mui/icons-material";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  createTimetableSlot,
  updateTimetableSlot,
  fetchTimetable,
} from "../../Redux/Slice/TimetableSlice";
import { getfacultiesAction } from "../../Redux/Action/supportDataAction";

// Constants
const BREAK_START = "12:00";
const BREAK_END = "13:00";
const CLASS_NAMES = [
  "1ST-BHMS-JR",
  "1ST-BHMS-SR",
  "2ND-BHMS-JR",
  "2ND-BHMS-SR",
  "3RD-BHMS-JR",
  "3RD-BHMS-SR",
  "4TH-BHMS-JR",
  "4TH-BHMS-SR",
];
const SUBJECTS = [
  "Anatomy - Theory",
  "Anatomy - Clinic - Batch A",
  "Anatomy - Clinic - Batch B",
  "Anatomy - Seminar",
  "Physiology - Theory",
  "Physiology - Clinic - Batch A",
  "Physiology - Clinic - Batch B",
  "Physiology - Seminar",
  "Homoeopathic Materia Medica - Theory",
  "Homoeopathic Materia Medica - Clinic - Batch A",
  "Homoeopathic Materia Medica - Clinic - Batch B",
  "Homoeopathic Materia Medica - Seminar",
  "Organon of Medicine - Theory",
  "Organon of Medicine - Clinic - Batch A",
  "Organon of Medicine - Clinic - Batch B",
  "Organon of Medicine - Seminar",
  "Homeopathic Pharmacy - Theory",
  "Homeopathic Pharmacy - Clinic - Batch A",
  "Homeopathic Pharmacy - Clinic - Batch B",
  "Homeopathic Pharmacy - Seminar",
  "Pathology - Theory",
  "Pathology - Clinic - Batch A",
  "Pathology - Clinic - Batch B",
  "Pathology - Seminar",
  "Forensic Medicine and Toxicology - Theory",
  "Forensic Medicine and Toxicology - Clinic - Batch A",
  "Forensic Medicine and Toxicology - Clinic - Batch B",
  "Forensic Medicine and Toxicology - Seminar",
  "Practice of Medicine - Theory",
  "Practice of Medicine - Clinic - Batch A",
  "Practice of Medicine - Clinic - Batch B",
  "Practice of Medicine - Seminar",
  "Surgery - Theory",
  "Surgery - Clinic - Batch A",
  "Surgery - Clinic - Batch B",
  "Surgery - Seminar",
  "Obstetrics and Gynaecology - Theory",
  "Obstetrics and Gynaecology - Clinic - Batch A",
  "Obstetrics and Gynaecology - Clinic - Batch B",
  "Obstetrics and Gynaecology - Seminar",
  "Repertory - Theory",
  "Repertory - Clinic - Batch A",
  "Repertory - Clinic - Batch B",
  "Repertory - Seminar",
  "Community Medicine - Theory",
  "Community Medicine - Clinic - Batch A",
  "Community Medicine - Clinic - Batch B",
  "Community Medicine - Seminar",
  "Pharmacy - Theory",
  "Pharmacy - Clinic - Batch A",
  "Pharmacy - Clinic - Batch B",
  "Pharmacy - Seminar",
  "PA 1 exam",
  "PA 2 exam",
  "PA 3 exam ",
  "TT 1 exam",
  "TT 2 exam",
  "TT 3 exam ",
  "Pre university exam",
  "Reading vacation",
  "Yoga",
  "English",
];

const fieldStyle = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    backgroundColor: "#F5F5F7",
    transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
    "& .MuiOutlinedInput-notchedOutline": {
      border: "1px solid transparent",
    },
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
    fontWeight: 500,
    "&.Mui-focused": {
      color: "#0071E3",
    },
  },
  "& .MuiSelect-select": {
    paddingTop: "16px",
    paddingBottom: "16px",
    fontWeight: 600,
    color: "#1D1D1F",
  },
  "& .MuiInputBase-input": {
    fontWeight: 600,
    color: "#1D1D1F",
  },
};

const validationSchema = Yup.object().shape({
  date: Yup.string().required("Date is required"),
  className: Yup.string().required("Academic class is required"),
  entries: Yup.array().of(
    Yup.object().shape({
      subject: Yup.string().required("Subject is required"),
      startTime: Yup.string().required("Start time is required"),
      endTime: Yup.string().required("End time is required"),
      facultyId: Yup.string().required("Faculty assignment is required"),
      description: Yup.string()
        .transform((value) => (value == null ? "" : value))
        .default(""),
    }),
  ),
});

const addOneHour = (time) => {
  if (!time) return "";
  const [h] = time.split(":").map(Number);
  const nextHour = (h + 1) % 24;
  return `${String(nextHour).padStart(2, "0")}:00`;
};

const isBreakSlot = (start, end) => {
  const [startHour] = start.split(":").map(Number);
  const [endHour] = end.split(":").map(Number);
  return startHour < 13 && endHour > 12;
};

const TimetableDialogForm = ({ open, setopen, editSlot, setEditSlot }) => {
  const dispatch = useDispatch();
  const { faculties } = useSelector((state) => state.supportData);
  const [isSaving, setIsSaving] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    dispatch(getfacultiesAction());
  }, [dispatch]);

  const handleClose = () => {
    setEditSlot(null);
    setopen(false);
  };

  const handleSnackbarClose = () => setSnackbar({ ...snackbar, open: false });

  const handleSubmit = async (values) => {
    setIsSaving(true);
    try {
      if (editSlot) {
        await dispatch(
          updateTimetableSlot({ id: editSlot.id, ...values }),
        ).unwrap();
        setSnackbar({
          open: true,
          message: "Schedule entry synchronized successfully",
          severity: "success",
        });
      } else {
        await dispatch(createTimetableSlot(values)).unwrap();
        setSnackbar({
          open: true,
          message: "Schedule entry established successfully",
          severity: "success",
        });
      }
      dispatch(fetchTimetable());
      handleClose();
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Persistence error: " + (err?.message || "Operation failed"),
        severity: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const initialValues = editSlot
    ? {
        date: editSlot.date?.split("T")[0] || "",
        className: editSlot.className || "",
        entries: [
          {
            subject: editSlot.subject || "",
            startTime: editSlot.startTime || "",
            endTime: editSlot.endTime || "",
            facultyId: editSlot.facultyId || editSlot.faculty?.id || "",
            description: editSlot.description || "",
          },
        ],
      }
    : {
        date: "",
        className: "",
        entries: [
          {
            subject: "",
            startTime: "",
            endTime: "",
            facultyId: "",
            description: "",
          },
        ],
      };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 600, md: 700 },
          bgcolor: "#FFFFFF",
          boxShadow: "-10px 0 30px rgba(0,0,0,0.05)",
          border: "none",
        },
      }}
    >
      <Box
        sx={{ p: 4, height: "100%", display: "flex", flexDirection: "column" }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 6,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "1.75rem",
                fontWeight: 700,
                color: "#1D1D1F",
                letterSpacing: "-0.02em",
                mb: 1,
              }}
            >
              {editSlot ? "Refine Schedule" : "Configure Sessions"}
            </Typography>
            <Typography sx={{ color: "#86868B", fontSize: "0.95rem" }}>
              {editSlot
                ? "Adjust the chronological parameters of this session."
                : "Establish new academic or clinical engagements for the faculty."}
            </Typography>
          </Box>
          <IconButton
            onClick={handleClose}
            sx={{ bgcolor: "#F5F5F7", "&:hover": { bgcolor: "#E8E8ED" } }}
          >
            <CloseOutlined />
          </IconButton>
        </Box>

        <Formik
          key={editSlot ? editSlot.id : "new"}
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
          }) => (
            <Form
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ flexGrow: 1, overflowY: "auto", pr: 1 }}>
                <Grid container spacing={3} sx={{ mb: 6, width: "100%" }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Session Date"
                      name="date"
                      value={values.date}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.date && Boolean(errors.date)}
                      helperText={touched.date && errors.date}
                      InputLabelProps={{ shrink: true }}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      fullWidth
                      label="Class Designation"
                      name="className"
                      value={values.className}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.className && Boolean(errors.className)}
                      helperText={touched.className && errors.className}
                      InputLabelProps={{ shrink: true }}
                      sx={fieldStyle}
                    >
                      <MenuItem value="" disabled>
                        Select Academic Class
                      </MenuItem>
                      {CLASS_NAMES.map((name) => (
                        <MenuItem
                          key={name}
                          value={name}
                          sx={{ borderRadius: "8px", mx: 1, my: 0.5 }}
                        >
                          {name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </Grid>

                <Divider sx={{ mb: 4, bgcolor: "#F5F5F7" }} />

                <Box
                  sx={{
                    mb: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <ScheduleOutlined sx={{ color: "#0071E3" }} />
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "#1D1D1F",
                    }}
                  >
                    Session Flow
                  </Typography>
                </Box>

                <FieldArray name="entries">
                  {({ push, remove }) => (
                    <Stack spacing={3} sx={{ pb: 4 }}>
                      {values.entries.map((entry, index) => (
                        <Box
                          key={index}
                          sx={{
                            p: 3,
                            borderRadius: "20px",
                            border: "1px solid #F5F5F7",
                            bgcolor: "#FFFFFF",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
                            position: "relative",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
                              borderColor: "#E5E5E5",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              mb: 3,
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.85rem",
                                color: "#6E6E73",
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                              }}
                            >
                              Entry Sequence #{index + 1}
                            </Typography>
                            {!editSlot && values.entries.length > 1 && (
                              <IconButton
                                onClick={() => remove(index)}
                                size="small"
                                sx={{
                                  color: "#FF3B30",
                                  bgcolor: "rgba(255,59,48,0.05)",
                                  "&:hover": { bgcolor: "rgba(255,59,48,0.1)" },
                                }}
                              >
                                <DeleteOutline fontSize="small" />
                              </IconButton>
                            )}
                          </Box>

                          <Stack spacing={2.5}>
                            <TextField
                              select
                              fullWidth
                              label="Elective/Subject"
                              name={`entries[${index}].subject`}
                              value={entry.subject}
                              onChange={handleChange}
                              error={
                                touched.entries?.[index]?.subject &&
                                Boolean(errors.entries?.[index]?.subject)
                              }
                              sx={fieldStyle}
                            >
                              <MenuItem value="" disabled>
                                Select Curricular Subject
                              </MenuItem>
                              {SUBJECTS.map((subj) => (
                                <MenuItem key={subj} value={subj}>
                                  {subj}
                                </MenuItem>
                              ))}
                            </TextField>

                            <Grid container spacing={2}>
                              <Grid item xs={6}>
                                <TextField
                                  fullWidth
                                  label="Commencement"
                                  type="time"
                                  name={`entries[${index}].startTime`}
                                  value={entry.startTime}
                                  InputLabelProps={{ shrink: true }}
                                  sx={fieldStyle}
                                  onChange={(e) => {
                                    const start = e.target.value;
                                    let end = addOneHour(start);
                                    if (isBreakSlot(start, end)) {
                                      setFieldValue(
                                        `entries[${index}].startTime`,
                                        BREAK_END,
                                      );
                                      setFieldValue(
                                        `entries[${index}].endTime`,
                                        addOneHour(BREAK_END),
                                      );
                                    } else {
                                      setFieldValue(
                                        `entries[${index}].startTime`,
                                        start,
                                      );
                                      setFieldValue(
                                        `entries[${index}].endTime`,
                                        end,
                                      );
                                    }
                                  }}
                                />
                              </Grid>
                              <Grid item xs={6}>
                                <TextField
                                  fullWidth
                                  label="Conclusion"
                                  type="time"
                                  name={`entries[${index}].endTime`}
                                  value={entry.endTime}
                                  InputLabelProps={{ shrink: true }}
                                  sx={fieldStyle}
                                  onChange={handleChange}
                                />
                              </Grid>
                            </Grid>

                            <Autocomplete
                              options={faculties?.data || []}
                              getOptionLabel={(option) => option.fullName || ""}
                              value={
                                faculties?.data?.find(
                                  (f) => f.id === entry.facultyId,
                                ) || null
                              }
                              onChange={(_, newValue) => {
                                setFieldValue(
                                  `entries[${index}].facultyId`,
                                  newValue ? newValue.id : "",
                                );
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Assigned Faculty"
                                  sx={fieldStyle}
                                  error={
                                    touched.entries?.[index]?.facultyId &&
                                    Boolean(errors.entries?.[index]?.facultyId)
                                  }
                                />
                              )}
                            />

                            <TextField
                              fullWidth
                              label="Scholarly Topics/Description"
                              name={`entries[${index}].description`}
                              placeholder="Detail the agenda..."
                              value={entry.description}
                              onChange={handleChange}
                              sx={fieldStyle}
                            />
                          </Stack>
                        </Box>
                      ))}

                      {!editSlot && (
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<AddCircleOutline />}
                          onClick={() => {
                            const last =
                              values.entries[values.entries.length - 1];
                            let nextStart = last.endTime;
                            let nextEnd = addOneHour(nextStart);
                            while (isBreakSlot(nextStart, nextEnd)) {
                              nextStart = addOneHour(nextEnd);
                              nextEnd = addOneHour(nextStart);
                            }
                            push({
                              subject: "",
                              startTime: nextStart,
                              endTime: nextEnd,
                              facultyId: "",
                              description: "",
                            });
                          }}
                          sx={{
                            py: 2,
                            borderRadius: "16px",
                            borderStyle: "dashed",
                            borderWidth: "2px",
                            color: "#86868B",
                            textTransform: "none",
                            borderColor: "#E5E5E5",
                            fontWeight: 600,
                            "&:hover": {
                              borderColor: "#0071E3",
                              color: "#0071E3",
                              bgcolor: "rgba(0,113,227,0.02)",
                            },
                          }}
                        >
                          Insert Sequential Engagement
                        </Button>
                      )}
                    </Stack>
                  )}
                </FieldArray>
              </Box>

              {/* Footer Actions */}
              <Box
                sx={{
                  pt: 3,
                  borderTop: "1px solid #F5F5F7",
                  display: "flex",
                  gap: 2,
                }}
              >
                <Button
                  variant="text"
                  onClick={handleClose}
                  sx={{
                    flex: 1,
                    py: 1.5,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    color: "#86868B",
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSaving}
                  startIcon={
                    isSaving ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <SaveOutlined />
                    )
                  }
                  sx={{
                    flex: 2,
                    py: 1.5,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 700,
                    bgcolor: "#0071E3",
                    boxShadow: "0 8px 24px rgba(0,113,227,0.2)",
                    "&:hover": {
                      bgcolor: "#0077ED",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  {editSlot ? "Update Schedule" : "Save Schedule"}
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: "12px", fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Drawer>
  );
};

export default TimetableDialogForm;
