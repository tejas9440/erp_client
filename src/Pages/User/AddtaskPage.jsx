import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Autocomplete,
  Snackbar,
  Alert,
  Chip,
  Grid,
  CircularProgress,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  getfacultiesAction,
  getTaskCategoryAction,
} from "../../Redux/Action/supportDataAction";
import {
  createTask,
  gettaskbyid,
  updateTask,
} from "../../Redux/Action/taskActions";
import { useNavigate, useLocation } from "react-router-dom";
import { PageShell, PageHeader, Card, CardBody } from "../../Components/UI";
import { Save, Close } from "@mui/icons-material";

const fieldStyle = {
  width: "100%",
  minWidth: "200px",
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
  "& .MuiInputBase-input": {
    fontSize: "0.9375rem",
    fontWeight: 600,
    color: "#1D1D1F",
  },
};

export default function TaskForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [editdata, seteditdata] = useState();

  const { task } = location.state || {};

  useEffect(() => {
    dispatch(getfacultiesAction());
    dispatch(getTaskCategoryAction());
  }, [dispatch]);

  useEffect(() => {
    const fetchTask = async () => {
      if (task?.id) {
        try {
          const data = await dispatch(gettaskbyid(task.id)).unwrap();
          seteditdata(data);
        } catch (err) {
          console.error("Failed to fetch task", err);
        }
      }
    };
    fetchTask();
  }, [dispatch, task]);

  const categories = useSelector(
    (state) => state.supportData?.taskCategory?.data || [],
  );
  const faculties = useSelector(
    (state) => state.supportData?.faculties?.data || [],
  );
  const priorities = ["LOW", "MEDIUM", "HIGH"];

  const formatDateInput = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 16);
  };

  const isEdit = Boolean(editdata?.data?.id);

  const validationSchema = Yup.object({
    taskName: Yup.string().required(
      "Strategic assignment nomenclature is required",
    ),
    description: Yup.string().required("Operational brief is required"),
    dueDate: Yup.date().required("Strategic deadline is required"),
    scheduleStart: Yup.date().required("Operational commencement is required"),
    priority: Yup.string().required("Priority level is required"),
    category: Yup.object()
      .nullable()
      .required("Functional category is required"),
    assignedUsers: Yup.array().min(
      1,
      "Assign to at least one clinical personnel",
    ),
  });

  const formik = useFormik({
    initialValues: {
      taskName: editdata?.data?.taskName || "",
      description: editdata?.data?.description || "",
      dueDate: formatDateInput(editdata?.data?.dueDate),
      scheduleStart: formatDateInput(editdata?.data?.scheduleStart),
      scheduleEnd:
        formatDateInput(editdata?.data?.scheduleEnd) ||
        formatDateInput(new Date(Date.now() + 86400000)),
      priority: editdata?.data?.priority || "MEDIUM",
      category:
        categories.find((cat) => cat.id === editdata?.data?.categoryId) || null,
      assignedUsers: editdata?.data?.userTasks?.map((ut) => ut.user) || [],
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const payload = {
          taskName: values.taskName,
          description: values.description,
          dueDate: values.dueDate,
          scheduleStart: values.scheduleStart,
          scheduleEnd: values.scheduleEnd,
          priority: values.priority,
          categoryId: values.category.id,
          assignedUsers: values.assignedUsers.map((u) => u.id),
        };

        if (editdata?.data?.id) {
          await dispatch(
            updateTask({ id: editdata.data.id, data: payload }),
          ).unwrap();
          setSnackbar({
            open: true,
            message: "Institutional directive updated.",
            severity: "success",
          });
        } else {
          await dispatch(createTask(payload)).unwrap();
          setSnackbar({
            open: true,
            message: "Strategic assignment established.",
            severity: "success",
          });
        }

        setTimeout(() => {
          navigate(-1);
          resetForm();
        }, 1000);
      } catch (err) {
        setSnackbar({
          open: true,
          message:
            err?.response?.data?.message ||
            "Strategic failure in communication",
          severity: "error",
        });
      }
    },
  });

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <PageShell>
        <PageHeader
          title={
            isEdit
              ? "Refine Institutional Assignment"
              : "Strategic Task Initiation"
          }
          subtitle={
            isEdit
              ? "Modify established parameters and operational delegations."
              : "Configure a new clinical directive and notify assigned personnel."
          }
          actions={
            <Button
              variant="outlined"
              startIcon={<Close sx={{ fontSize: 16 }} />}
              onClick={() => navigate(-1)}
              sx={{
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                border: "1px solid #E5E5E5",
                color: "#1D1D1F",
                px: 3,
                "&:hover": { bgcolor: "#F5F5F7", borderColor: "#D1D1D1" },
              }}
            >
              Discard Changes
            </Button>
          }
        />

        <Card
          sx={{
            maxWidth: 900,
            mx: "auto",
            borderRadius: "24px",
            border: "1px solid #E5E5E5",
            boxShadow: "0 8px 32px rgba(0,0,0,0.04)",
          }}
        >
          <CardBody sx={{ p: { xs: 3, md: 5 } }}>
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                  <TextField
                    fullWidth
                    label="Assignment Name"
                    name="taskName"
                    placeholder="e.g. Annual Clinical Audit"
                    value={formik.values.taskName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.taskName && Boolean(formik.errors.taskName)
                    }
                    helperText={
                      formik.touched.taskName && formik.errors.taskName
                    }
                    sx={fieldStyle}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    select
                    fullWidth
                    label="Priority Level"
                    name="priority"
                    value={formik.values.priority}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.priority && Boolean(formik.errors.priority)
                    }
                    helperText={
                      formik.touched.priority && formik.errors.priority
                    }
                    InputLabelProps={{ shrink: true }}
                    sx={fieldStyle}
                  >
                    {priorities.map((level) => (
                      <MenuItem key={level} value={level}>
                        {level}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Autocomplete
                    options={categories}
                    getOptionLabel={(option) => option.name}
                    value={formik.values.category}
                    onChange={(_, value) =>
                      formik.setFieldValue("category", value)
                    }
                    isOptionEqualToValue={(o, v) => o?.id === v?.id}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Task Category"
                        name="category"
                        error={
                          formik.touched.category &&
                          Boolean(formik.errors.category)
                        }
                        helperText={
                          formik.touched.category && formik.errors.category
                        }
                        sx={fieldStyle}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    options={faculties}
                    getOptionLabel={(o) => o?.fullName || ""}
                    value={formik.values.assignedUsers}
                    isOptionEqualToValue={(o, v) => o?.id === v?.id}
                    onChange={(_, value) =>
                      formik.setFieldValue("assignedUsers", value)
                    }
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => (
                        <Chip
                          {...getTagProps({ index })}
                          key={option.id}
                          label={option.fullName}
                          size="small"
                          sx={{
                            backgroundColor: "rgba(0,113,227,0.08)",
                            color: "#0071E3",
                            fontWeight: 700,
                            borderRadius: "8px",
                            border: "1px solid rgba(0,113,227,0.1)",
                          }}
                        />
                      ))
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Assigned Clinical Lead"
                        name="assignedUsers"
                        error={
                          formik.touched.assignedUsers &&
                          Boolean(formik.errors.assignedUsers)
                        }
                        helperText={
                          formik.touched.assignedUsers &&
                          formik.errors.assignedUsers
                        }
                        sx={fieldStyle}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Operational Commencement"
                    type="datetime-local"
                    name="scheduleStart"
                    value={formik.values.scheduleStart}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.scheduleStart &&
                      Boolean(formik.errors.scheduleStart)
                    }
                    helperText={
                      formik.touched.scheduleStart &&
                      formik.errors.scheduleStart
                    }
                    InputLabelProps={{ shrink: true }}
                    sx={fieldStyle}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Strategic Deadline"
                    type="datetime-local"
                    name="dueDate"
                    value={formik.values.dueDate}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.dueDate && Boolean(formik.errors.dueDate)
                    }
                    helperText={formik.touched.dueDate && formik.errors.dueDate}
                    InputLabelProps={{ shrink: true }}
                    sx={fieldStyle}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={5}
                    label="Operational Brief & Instructions"
                    name="description"
                    placeholder="Establish specific clinical protocols and deliverables..."
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.description &&
                      Boolean(formik.errors.description)
                    }
                    helperText={
                      formik.touched.description && formik.errors.description
                    }
                    sx={fieldStyle}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2 }}
                  >
                    <Button
                      type="submit"
                      variant="contained"
                      disableElevation
                      startIcon={
                        formik.isSubmitting ? (
                          <CircularProgress size={18} color="inherit" />
                        ) : (
                          <Save />
                        )
                      }
                      sx={{
                        borderRadius: "14px",
                        backgroundColor: "#0071E3",
                        boxShadow: "0 4px 12px rgba(0, 113, 227, 0.2)",
                        textTransform: "none",
                        px: 8,
                        py: 1.75,
                        fontWeight: 800,
                        fontSize: "1rem",
                        transition: "all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)",
                        "&:hover": {
                          backgroundColor: "#0077ED",
                          boxShadow: "0 8px 24px rgba(0, 113, 227, 0.3)",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      {isEdit ? "Update Task" : "Save Task"}
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardBody>
        </Card>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{
              borderRadius: "12px",
              bgcolor: snackbar.severity === "success" ? "#34C759" : "#FF3B30",
              color: "#fff",
              fontWeight: 600,
              "& .MuiAlert-icon": { color: "#fff" },
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </PageShell>
    </LocalizationProvider>
  );
}
