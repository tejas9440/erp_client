import React, { useEffect, useRef, useMemo } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  CircularProgress,
  IconButton,
  Grid,
  Typography,
} from "@mui/material";
import {
  Add,
  Delete,
  CloudUpload,
  Description,
  Attachment,
  TaskAlt,
  Save,
  Close,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  createProject,
  getProjectById,
  updateProject,
} from "../../Redux/Action/projectActions";
import {
  getfacultiesAction,
  getTaskCategoryAction,
} from "../../Redux/Action/supportDataAction";
import {
  PageShell,
  PageHeader,
  Card,
  CardBody,
  CardHeader,
  SectionDivider,
} from "../../Components/UI";
import { toast } from "react-toastify";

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

function getLocalDateTimeForInput() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const localISOTime = new Date(now.getTime() - offset * 60000).toISOString();
  return localISOTime.slice(0, 16);
}

const BLANK_TASK = {
  taskName: "",
  description: "",
  dueDate: "",
  scheduleStart: "",
  scheduleEnd: getLocalDateTimeForInput(),
  priority: "MEDIUM",
  assignedUsers: [],
};

const defaultValues = {
  name: "",
  description: "",
  priority: "MEDIUM",
  startdate: getLocalDateTimeForInput(),
  enddate: "",
  projectmanagerId: "",
  categoryId: "",
  tasks: [BLANK_TASK],
  documents: [],
};

const ProjectFormPage = () => {
  const { state } = useLocation();
  const id = state?.id || null;
  const isEdit = id && id !== "create";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { project, loading } = useSelector((state) => state.project);
  const categories = useSelector(
    (state) => state.supportData?.taskCategory?.data || [],
  );
  const faculties = useSelector(
    (state) => state.supportData?.faculties?.data || [],
  );
  const priorities = ["LOW", "MEDIUM", "HIGH"];
  const fileInputRef = useRef();

  useEffect(() => {
    dispatch(getfacultiesAction());
    dispatch(getTaskCategoryAction());
    if (isEdit) {
      dispatch(getProjectById(id));
    }
  }, [dispatch, id, isEdit]);

  const initialValues = useMemo(() => {
    if (!isEdit || !project || !project.data) {
      return defaultValues;
    }

    const proj = project.data;

    return {
      name: proj.name || "",
      description: proj.description || "",
      priority: proj.priority || "MEDIUM",
      startdate: proj.startdate
        ? proj.startdate.slice(0, 16)
        : getLocalDateTimeForInput(),
      enddate: proj.enddate ? proj.enddate.slice(0, 16) : "",
      projectmanagerId: proj.projectmanager?.id || "",
      categoryId: proj.category?.id || "",
      tasks: proj.tasks?.length
        ? proj.tasks.map((t) => ({
            taskName: t.taskName || "",
            description: t.description || "",
            dueDate: t.dueDate?.slice(0, 16) || "",
            scheduleStart: t.scheduleStart?.slice(0, 16) || "",
            scheduleEnd: t.scheduleEnd?.slice(0, 16) || "",
            priority: t.priority || "MEDIUM",
            assignedUsers: t.assignedUsers?.map((u) => u.id) || [],
          }))
        : [BLANK_TASK],
      documents: [],
    };
  }, [isEdit, project]);

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      name: Yup.string().required("Project Name is required"),
      description: Yup.string().required("Description is required"),
      priority: Yup.string().required("Priority is required"),
      startdate: Yup.date().required("Start date is required"),
      enddate: Yup.date()
        .required("End date is required")
        .min(Yup.ref("startdate"), "End date must be after start date"),
      projectmanagerId: Yup.string().required("Project Manager is required"),
      categoryId: Yup.string().required("Category is required"),
      tasks: Yup.array().of(
        Yup.object().shape({
          taskName: Yup.string().required("Task name is required"),
          description: Yup.string().required("Task description is required"),
          dueDate: Yup.date()
            .required("Deadline is required")
            .min(Yup.ref("scheduleStart"), "Deadline must be after start"),
          scheduleStart: Yup.date().required("Start date is required"),
          scheduleEnd: Yup.date().notRequired(),
          priority: Yup.string().required("Priority is required"),
          assignedUsers: Yup.array()
            .min(1, "Assign at least one person")
            .of(Yup.string()),
        }),
      ),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("description", values.description);
        formData.append("priority", values.priority);
        formData.append("startdate", values.startdate);
        formData.append("enddate", values.enddate);
        formData.append("projectmanagerId", values.projectmanagerId);
        formData.append("categoryId", values.categoryId);

        // Map categoryId to tasks and stringify
        const tasksWithCategory = values.tasks.map((task) => ({
          ...task,
          categoryId: values.categoryId,
        }));
        formData.append("tasks", JSON.stringify(tasksWithCategory));

        // Separate existing docs from new files
        const existingDocs = values.documents.filter(
          (doc) => !(doc instanceof File),
        );
        formData.append("existingDocuments", JSON.stringify(existingDocs));

        // Append actual files
        values.documents
          .filter((doc) => doc instanceof File)
          .forEach((file) => formData.append("documents", file));

        if (isEdit) {
          await dispatch(updateProject({ id, updatedData: formData })).unwrap();
        } else {
          await dispatch(createProject(formData)).unwrap();
        }
        navigate("/project");
      } catch (error) {
        console.error("Project submission failed:", error);
      }
    },
    validateOnChange: false,
    validateOnBlur: true,
    enableReinitialize: true,
  });

  if (loading && isEdit) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 20,
        }}
      >
        <CircularProgress
          thickness={5}
          size={48}
          sx={{ color: "#0071E3", mb: 2 }}
        />
        <Typography sx={{ color: "#86868B", fontWeight: 500 }}>
          Decrypting project blueprint...
        </Typography>
      </Box>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title={isEdit ? "Edit Project" : "Create New Project"}
        subtitle={
          isEdit
            ? "Modify project details, milestones, and assignments."
            : "Define your project goals, timeline, and team."
        }
        actions={
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            startIcon={<Close sx={{ fontSize: 16 }} />}
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              px: 3,
              fontWeight: 600,
              border: "1px solid #E5E5E5",
              color: "#1D1D1F",
              "&:hover": { bgcolor: "#F5F5F7", borderColor: "#D1D1D1" },
            }}
          >
            Go Back
          </Button>
        }
      />

      <form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={3}>
          {/* Main Details */}
          <Grid item xs={12} lg={8}>
            <Card sx={{ mb: 3 }}>
              <CardHeader
                title="Project Details"
                icon={<Description sx={{ fontSize: 20, color: "#0071E3" }} />}
              />
              <CardBody sx={{ p: 3 }}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Project Name"
                      name="name"
                      placeholder="Enter project name..."
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      error={formik.touched.name && !!formik.errors.name}
                      helperText={formik.touched.name && formik.errors.name}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description"
                      name="description"
                      multiline
                      rows={3}
                      placeholder="What is this project about?"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.description &&
                        !!formik.errors.description
                      }
                      helperText={
                        formik.touched.description && formik.errors.description
                      }
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Priority"
                      name="priority"
                      value={formik.values.priority}
                      onChange={formik.handleChange}
                      InputLabelProps={{ shrink: true }}
                      sx={fieldStyle}
                    >
                      {priorities.map((p) => (
                        <MenuItem key={p} value={p}>
                          {p}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Project Category"
                      name="categoryId"
                      value={formik.values.categoryId}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.categoryId && !!formik.errors.categoryId
                      }
                      helperText={
                        formik.touched.categoryId && formik.errors.categoryId
                      }
                      InputLabelProps={{ shrink: true }}
                      sx={fieldStyle}
                    >
                      {categories.map((cat) => (
                        <MenuItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="datetime-local"
                      name="startdate"
                      label="Start Date"
                      InputLabelProps={{ shrink: true }}
                      value={formik.values.startdate}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.startdate && !!formik.errors.startdate
                      }
                      helperText={
                        formik.touched.startdate && formik.errors.startdate
                      }
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="datetime-local"
                      name="enddate"
                      label="End Date"
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: formik.values.startdate }}
                      value={formik.values.enddate}
                      onChange={formik.handleChange}
                      error={formik.touched.enddate && !!formik.errors.enddate}
                      helperText={
                        formik.touched.enddate && formik.errors.enddate
                      }
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            <Box sx={{ mb: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 2,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    fontWeight: 700,
                    color: "#1D1D1F",
                  }}
                >
                  <TaskAlt sx={{ color: "#0071E3" }} /> Project Tasks
                </Typography>
                <Button
                  variant="contained"
                  disableElevation
                  startIcon={<Add />}
                  onClick={() =>
                    formik.setFieldValue("tasks", [
                      ...formik.values.tasks,
                      BLANK_TASK,
                    ])
                  }
                  sx={{
                    borderRadius: "10px",
                    textTransform: "none",
                    bgcolor: "#0071E3",
                    fontWeight: 700,
                    px: 3,
                    "&:hover": { bgcolor: "#0077ED" },
                  }}
                >
                  Add Task
                </Button>
              </Box>

              {formik.values.tasks.map((task, index) => (
                <Card
                  key={index}
                  sx={{
                    mb: 2,
                    position: "relative",
                    overflow: "visible",
                    bgcolor: "#ffffff",
                    borderRadius: "16px",
                    border: "1px solid #F0F0F2",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
                  }}
                >
                  {formik.values.tasks.length > 1 && (
                    <IconButton
                      color="error"
                      onClick={() => {
                        const newTasks = [...formik.values.tasks];
                        newTasks.splice(index, 1);
                        formik.setFieldValue("tasks", newTasks);
                      }}
                      sx={{
                        position: "absolute",
                        right: -10,
                        top: -10,
                        bgcolor: "#ffffff",
                        border: "1px solid #E5E5E5",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                        zIndex: 1,
                        "&:hover": {
                          bgcolor: "#FF3B30",
                          color: "#ffffff",
                          borderColor: "#FF3B30",
                        },
                      }}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  )}
                  <CardBody sx={{ p: 2.5 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={8}>
                        <TextField
                          fullWidth
                          label="Task Name"
                          name={`tasks[${index}].taskName`}
                          placeholder="What needs to be done?"
                          value={task.taskName}
                          onChange={formik.handleChange}
                          error={
                            formik.touched.tasks?.[index]?.taskName &&
                            !!formik.errors.tasks?.[index]?.taskName
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.taskName &&
                            formik.errors.tasks?.[index]?.taskName
                          }
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField
                          select
                          fullWidth
                          label="Priority"
                          name={`tasks[${index}].priority`}
                          value={task.priority}
                          onChange={formik.handleChange}
                          error={
                            formik.touched.tasks?.[index]?.priority &&
                            !!formik.errors.tasks?.[index]?.priority
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.priority &&
                            formik.errors.tasks?.[index]?.priority
                          }
                          sx={fieldStyle}
                        >
                          {priorities.map((p) => (
                            <MenuItem key={p} value={p}>
                              {p}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Task Description"
                          name={`tasks[${index}].description`}
                          placeholder="Briefly describe the task..."
                          value={task.description}
                          onChange={formik.handleChange}
                          error={
                            formik.touched.tasks?.[index]?.description &&
                            !!formik.errors.tasks?.[index]?.description
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.description &&
                            formik.errors.tasks?.[index]?.description
                          }
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          type="datetime-local"
                          fullWidth
                          label="Start Date"
                          name={`tasks[${index}].scheduleStart`}
                          InputLabelProps={{ shrink: true }}
                          inputProps={{ min: formik.values.startdate }}
                          value={task.scheduleStart}
                          onChange={formik.handleChange}
                          error={
                            formik.touched.tasks?.[index]?.scheduleStart &&
                            !!formik.errors.tasks?.[index]?.scheduleStart
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.scheduleStart &&
                            formik.errors.tasks?.[index]?.scheduleStart
                          }
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          type="datetime-local"
                          fullWidth
                          label="Deadline"
                          name={`tasks[${index}].dueDate`}
                          InputLabelProps={{ shrink: true }}
                          inputProps={{
                            min: task.scheduleStart || formik.values.startdate,
                          }}
                          value={task.dueDate}
                          onChange={formik.handleChange}
                          error={
                            formik.touched.tasks?.[index]?.dueDate &&
                            !!formik.errors.tasks?.[index]?.dueDate
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.dueDate &&
                            formik.errors.tasks?.[index]?.dueDate
                          }
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          select
                          fullWidth
                          SelectProps={{ multiple: true }}
                          label="Assign To"
                          name={`tasks[${index}].assignedUsers`}
                          value={task.assignedUsers || []}
                          onChange={(e) =>
                            formik.setFieldValue(
                              `tasks[${index}].assignedUsers`,
                              e.target.value,
                            )
                          }
                          error={
                            formik.touched.tasks?.[index]?.assignedUsers &&
                            !!formik.errors.tasks?.[index]?.assignedUsers
                          }
                          helperText={
                            formik.touched.tasks?.[index]?.assignedUsers &&
                            formik.errors.tasks?.[index]?.assignedUsers
                          }
                          sx={fieldStyle}
                        >
                          {faculties.map((f) => (
                            <MenuItem key={f.id} value={f.id}>
                              {f.fullName}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                  </CardBody>
                </Card>
              ))}
            </Box>
          </Grid>

          {/* Sidebar Details */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ mb: 3 }}>
              <CardHeader
                title="Management"
                icon={<Attachment sx={{ fontSize: 20, color: "#0071E3" }} />}
              />
              <CardBody sx={{ p: 3 }}>
                <TextField
                  select
                  fullWidth
                  label="Project Manager"
                  name="projectmanagerId"
                  value={formik.values.projectmanagerId}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.projectmanagerId &&
                    !!formik.errors.projectmanagerId
                  }
                  helperText={
                    formik.touched.projectmanagerId &&
                    formik.errors.projectmanagerId
                  }
                  sx={fieldStyle}
                >
                  {faculties.map((f) => (
                    <MenuItem key={f.id} value={f.id}>
                      {f.fullName}
                    </MenuItem>
                  ))}
                </TextField>
              </CardBody>
            </Card>

            <Card sx={{ mb: 3 }}>
              <CardHeader
                title="Attachments"
                actions={
                  <Button
                    size="small"
                    component="label"
                    startIcon={<CloudUpload />}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      color: "#0071E3",
                    }}
                  >
                    Upload
                    <input
                      type="file"
                      hidden
                      multiple
                      accept="image/*,application/pdf"
                      onChange={(e) => {
                        const files = Array.from(e.target.files);
                        const MAX_SIZE = 5 * 1024 * 1024; // 5MB

                        const tooBig = files.find(f => f.size > MAX_SIZE);
                        if (tooBig) {
                          toast.error(`"${tooBig.name}" is too large (max 5MB).`);
                          e.target.value = null; // Clear input
                          return;
                        }

                        formik.setFieldValue("documents", [...formik.values.documents, ...files]);
                        e.target.value = null;
                      }}
                    />
                  </Button>
                }
              />
              <CardBody sx={{ p: 3 }}>
                {formik.values.documents.length === 0 ? (
                  <Box
                    sx={{
                      textAlign: "center",
                      py: 3,
                      bgcolor: "#F5F5F7",
                      borderRadius: "16px",
                      border: "1px dashed #E5E5E5",
                    }}
                  >
                    <Attachment
                      sx={{ color: "#86868B", mb: 1, fontSize: 28 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: "#86868B", fontWeight: 500 }}
                    >
                      No files attached
                    </Typography>
                  </Box>
                ) : (
                  <Box display="grid" gap={1}>
                    {formik.values.documents.map((file, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          p: 1.5,
                          borderRadius: "12px",
                          border: "1px solid #F5F5F7",
                          bgcolor: "#ffffff",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            bgcolor: "#F9F9FB",
                          },
                        }}
                      >
                        <Description
                          sx={{ mr: 1.5, color: "#0071E3", fontSize: 18 }}
                        />
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography sx={{ flexGrow: 1, fontSize: '0.85rem', fontWeight: 600, color: '#1D1D1F', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {file instanceof File ? file.name : (file.document?.split("/").pop() || "Attached File")}
                        </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#86868B" }}
                          >
                            {(file.size / 1024).toFixed(1)} KB
                          </Typography>
                        </Box>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => {
                            const updated = [...formik.values.documents];
                            updated.splice(index, 1);
                            formik.setFieldValue("documents", updated);
                          }}
                        >
                          <Close fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                )}
              </CardBody>
            </Card>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disableElevation
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <Save />
                )
              }
              sx={{
                bgcolor: "#0071E3",
                color: "#ffffff",
                borderRadius: "12px",
                py: 1.5,
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#0077ED",
                  transform: "translateY(-1px)",
                },
                transition: "all 0.2s ease",
              }}
            >
              {isEdit ? "Update Project" : "Save Project"}
            </Button>
          </Grid>
        </Grid>
        {Object.keys(formik.errors).length > 0 && formik.submitCount > 0 && (
          <Box sx={{ mt: 2, p: 2, bgcolor: "#FFF5F5", borderRadius: "8px", border: "1px solid #FFDada" }}>
            <Typography variant="body2" color="error" sx={{ fontWeight: 600 }}>
              Please fix the following errors before saving:
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "1.5rem" }}>
              {Object.entries(formik.errors).map(([key, value]) => (
                <li key={key}>
                  <Typography variant="caption" color="error">
                    {key === "tasks" 
                      ? "Some task fields are missing or dates are out of range. Please review each task."
                      : (typeof value === "string" ? value : `Review ${key} section`)}
                  </Typography>
                </li>
              ))}
            </ul>
          </Box>
        )}
      </form>
    </PageShell>
  );
};

export default ProjectFormPage;
