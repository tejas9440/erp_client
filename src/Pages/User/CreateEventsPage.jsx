import React, { useEffect, useRef, useMemo } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  CircularProgress,
  IconButton,
  Grid,
  Chip,
  Stack,
  Tooltip,
} from "@mui/material";
import {
  Add,
  DeleteOutline,
  CloudUploadOutlined,
  CalendarMonthOutlined,
  TaskAltOutlined,
  DescriptionOutlined,
  SaveOutlined,
  ArrowBackIosNewOutlined,
  AttachmentOutlined,
  CloseOutlined,
  Security,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  createEventAction,
  getEventByIdAction,
  updateeventAction,
} from "../../Redux/Action/projectActions";
import {
  getfacultiesAction,
  getTaskCategoryAction,
} from "../../Redux/Action/supportDataAction";
import { PageShell, PageHeader, Card, CardBody, CardHeader } from "../../Components/UI";

const fieldStyle = {
  width: '100%',
  minWidth: '200px',
  '& .MuiOutlinedInput-root': {
    borderRadius: '16px',
    backgroundColor: '#F5F5F7',
    transition: 'all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)',
    '& .MuiOutlinedInput-notchedOutline': {
      border: '1px solid transparent',
    },
    '&:hover': {
      backgroundColor: '#E8E8ED',
    },
    '&.Mui-focused': {
      backgroundColor: '#FFFFFF',
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '2px',
        borderColor: '#0071E3',
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.9rem',
    color: '#6E6E73',
    fontWeight: 500,
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
  '& .MuiInputBase-input': {
    fontSize: '0.9375rem',
    fontWeight: 600,
    color: '#1D1D1F',
  }
};

// Helper for local datetime in proper format (YYYY-MM-DDTHH:MM)
function getLocalDateTimeForInput() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const localISOTime = new Date(now.getTime() - offset * 60000).toISOString();
  return localISOTime.slice(0, 16);
}

// Blank task template
const BLANK_TASK = {
  taskName: "",
  description: "",
  dueDate: "",
  scheduleStart: "",
  scheduleEnd: getLocalDateTimeForInput(),
  priority: "MEDIUM",
  assignedUsers: [],
  categoryId: "",
};

// Default event values
const defaultValues = {
  name: "",
  description: "",
  priority: "MEDIUM",
  startdate: getLocalDateTimeForInput(),
  enddate: "",
  projectmanagerId: "",
  tasks: [BLANK_TASK],
  documents: [],
};

const CreateEventsPage = () => {
  const { state } = useLocation();
  const id = state?.id || null;
  const isEdit = id && id !== "create";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { event, loading } = useSelector((state) => state.event);
  const faculties = useSelector((state) => state.supportData?.faculties?.data) || [];
  const categories = useSelector((state) => state.supportData?.taskCategory?.data) || [];
  const priorities = ["LOW", "MEDIUM", "HIGH"];
  const fileInputRef = useRef();

  useEffect(() => {
    dispatch(getfacultiesAction());
    dispatch(getTaskCategoryAction());
    if (isEdit) dispatch(getEventByIdAction(id));
  }, [dispatch, id, isEdit]);

  const initialValues = useMemo(() => {
    if (!isEdit || !event?.data) return defaultValues;

    const proj = event.data;

    return {
      name: proj.name || "",
      description: proj.description || "",
      priority: proj.priority || "MEDIUM",
      startdate: proj.startdate ? proj.startdate.slice(0, 16) : getLocalDateTimeForInput(),
      enddate: proj.enddate ? proj.enddate.slice(0, 16) : "",
      projectmanagerId: proj.projectmanager?.id || "",
      tasks: proj.tasks?.length
        ? proj.tasks.map((t) => ({
          id: t.id,
          taskName: t.taskName || "",
          description: t.description || "",
          dueDate: t.dueDate?.slice(0, 16) || "",
          scheduleStart: t.scheduleStart?.slice(0, 16) || "",
          scheduleEnd: t.scheduleEnd?.slice(0, 16) || "",
          priority: t.priority || "MEDIUM",
          assignedUsers: t.userTasks?.map((u) => u.userId) || [],
          categoryId: t.category?.id || "",
        }))
        : [BLANK_TASK],

      documents: proj.documents?.map((doc) => ({
        ...doc,
        preview: doc.document,
      })) || [],
    };
  }, [isEdit, event]);

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      name: Yup.string().required("Event nomenclature is required"),
      description: Yup.string().required("Operational description is required"),
      startdate: Yup.date().required("Inception date is required"),
      enddate: Yup.date().required("Termination date is required"),
      projectmanagerId: Yup.string().required("Event coordinator assignment is required"),
      tasks: Yup.array().of(
        Yup.object().shape({
          taskName: Yup.string().required("Sub-task identity required"),
          description: Yup.string().required("Sub-task brief required"),
          dueDate: Yup.date().required("Deadline required"),
          scheduleStart: Yup.date().required("Kick-off required"),
          scheduleEnd: Yup.date().required("Target wrap-up required"),
          priority: Yup.string().required("Urgency level required"),
          categoryId: Yup.string().required("Functional category required"),
          assignedUsers: Yup.array().min(1, "Assign at least one personnel").of(Yup.string()),
        })
      ),
    }),
    enableReinitialize: true,
    onSubmit: (values) => {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("priority", values.priority);
      formData.append("startdate", values.startdate);
      formData.append("enddate", values.enddate);
      formData.append("projectmanagerId", values.projectmanagerId);
      formData.append("tasks", JSON.stringify(values.tasks));

      const existingDocumentIds = values.documents
        .filter((d) => !(d instanceof File))
        .map((d) => d.id);

      formData.append("existingDocumentIds", JSON.stringify(existingDocumentIds));

      values.documents
        .filter((d) => d instanceof File)
        .forEach((file) => formData.append("documents", file));

      if (isEdit) {
        dispatch(updateeventAction({ id, updatedData: formData }));
      } else {
        dispatch(createEventAction(formData));
      }
      navigate(-1);
    },
  });

  if (loading && isEdit) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
        <CircularProgress thickness={5} size={48} sx={{ color: '#0071E3' }} />
      </Box>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title={isEdit ? "Refine Event Architecture" : "Strategic Event Initiation"}
        subtitle={isEdit ? "Modify established parameters and sub-task delegations." : "Configure institutional events with managed milestones and documentation."}
        actions={
          <Button
            variant="outlined"
            startIcon={<ArrowBackIosNewOutlined sx={{ fontSize: 16 }} />}
            onClick={() => navigate(-1)}
            sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, border: '1px solid #E5E5E5', color: '#1D1D1F' }}
          >
            Discard Changes
          </Button>
        }
      />

      <form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            {/* Core Parameters */}
            <Card sx={{ mb: 4 }}>
              <CardHeader 
                title="Event Parameters" 
                icon={<CalendarMonthOutlined sx={{ color: '#0071E3' }} />}
              />
              <CardBody>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Event Name"
                      name="name"
                      placeholder="e.g. Annual Symposium"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      error={formik.touched.name && Boolean(formik.errors.name)}
                      helperText={formik.touched.name && formik.errors.name}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      label="Operational Brief"
                      name="description"
                      placeholder="Detail the strategic objectives and scope..."
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      error={formik.touched.description && Boolean(formik.errors.description)}
                      helperText={formik.touched.description && formik.errors.description}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="datetime-local"
                      label="Operational Commencement"
                      name="startdate"
                      InputLabelProps={{ shrink: true }}
                      value={formik.values.startdate}
                      onChange={formik.handleChange}
                      error={formik.touched.startdate && Boolean(formik.errors.startdate)}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="datetime-local"
                      label="Strategic Termination"
                      name="enddate"
                      InputLabelProps={{ shrink: true }}
                      value={formik.values.enddate}
                      onChange={formik.handleChange}
                      error={formik.touched.enddate && Boolean(formik.errors.enddate)}
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            {/* Sub-Task Management */}
            <Box sx={{ mb: 4 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <TaskAltOutlined sx={{ color: '#0071E3' }} /> Milestone Architecture
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => formik.setFieldValue("tasks", [...formik.values.tasks, BLANK_TASK])}
                  sx={{ borderRadius: '10px', textTransform: 'none', bgcolor: '#0071E3' }}
                >
                  Add Milestone
                </Button>
              </Stack>

              {formik.values.tasks.map((task, index) => (
                <Card key={index} sx={{ mb: 2, position: 'relative', overflow: 'visible' }}>
                  <IconButton
                    color="error"
                    size="small"
                    onClick={() => {
                        const newTasks = [...formik.values.tasks];
                        newTasks.splice(index, 1);
                        formik.setFieldValue("tasks", newTasks.length ? newTasks : [BLANK_TASK]);
                    }}
                    sx={{ position: 'absolute', right: -12, top: -12, bgcolor: '#FFFFFF', border: '1px solid #E5E5E5', '&:hover': { bgcolor: '#FF3B30', color: '#FFFFFF' } }}
                  >
                    <CloseOutlined fontSize="small" />
                  </IconButton>
                  <CardBody>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={7}>
                        <TextField
                          fullWidth
                          label="Milestone Title"
                          name={`tasks[${index}].taskName`}
                          value={task.taskName}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={5}>
                        <TextField
                          select
                          fullWidth
                          label="Priority Level"
                          name={`tasks[${index}].priority`}
                          value={task.priority}
                          onChange={formik.handleChange}
                          InputLabelProps={{ shrink: true }}
                          sx={fieldStyle}
                        >
                          {priorities.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Milestone Brief"
                          name={`tasks[${index}].description`}
                          value={task.description}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          select
                          fullWidth
                          label="Category"
                          name={`tasks[${index}].categoryId`}
                          value={task.categoryId}
                          onChange={formik.handleChange}
                          InputLabelProps={{ shrink: true }}
                          sx={fieldStyle}
                        >
                          {categories.map((cat) => <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                           select
                           fullWidth
                           SelectProps={{ multiple: true }}
                           label="Assigned Personnel"
                           name={`tasks[${index}].assignedUsers`}
                           value={task.assignedUsers || []}
                           onChange={(e) => formik.setFieldValue(`tasks[${index}].assignedUsers`, e.target.value)}
                           InputLabelProps={{ shrink: true }}
                           sx={fieldStyle}
                        >
                            {faculties.map((f) => <MenuItem key={f.id} value={f.id}>{f.fullName}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          type="datetime-local"
                          fullWidth
                          label="Milestone Launch"
                          name={`tasks[${index}].scheduleStart`}
                          InputLabelProps={{ shrink: true }}
                          value={task.scheduleStart}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          type="datetime-local"
                          fullWidth
                          label="Deadline Protocol"
                          name={`tasks[${index}].dueDate`}
                          InputLabelProps={{ shrink: true }}
                          value={task.dueDate}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                    </Grid>
                  </CardBody>
                </Card>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} lg={4}>
            {/* Leadership Assignment */}
            <Card sx={{ mb: 4 }}>
              <CardHeader title="Accountable Leadership" icon={<Security sx={{ color: '#0071E3', fontSize: 20 }} />} />
              <CardBody>
                <TextField
                  select
                  fullWidth
                  label="Event Controller"
                  name="projectmanagerId"
                  value={formik.values.projectmanagerId}
                  onChange={formik.handleChange}
                  error={formik.touched.projectmanagerId && Boolean(formik.errors.projectmanagerId)}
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

            {/* Document Repositor */}
            <Card sx={{ mb: 4 }}>
              <CardHeader 
                title="Evidence & Briefs" 
                icon={<AttachmentOutlined sx={{ color: '#0071E3', fontSize: 20 }} />}
                actions={
                  <Button
                    size="small"
                    component="label"
                    startIcon={<CloudUploadOutlined />}
                    sx={{ textTransform: 'none', color: '#0071E3', fontWeight: 600 }}
                  >
                    Upload
                    <input
                      type="file"
                      hidden
                      multiple
                      accept="image/*,application/pdf"
                      onChange={(e) => {
                        const files = Array.from(e.target.files);
                        formik.setFieldValue("documents", [...formik.values.documents, ...files]);
                        e.target.value = null;
                      }}
                    />
                  </Button>
                }
              />
              <CardBody>
                {formik.values.documents.length === 0 ? (
                  <Box sx={{ p: 4, textAlign: 'center', bgcolor: '#F5F5F7', borderRadius: '16px', border: '1px dashed #E5E5E5' }}>
                    <DescriptionOutlined sx={{ fontSize: 32, color: '#8E8E93', mb: 1.5 }} />
                    <Typography variant="body2" sx={{ color: '#86868B', fontWeight: 500 }}>
                        No strategic documents attached.
                    </Typography>
                  </Box>
                ) : (
                  <Stack spacing={1}>
                    {formik.values.documents.map((file, idx) => (
                      <Paper 
                        key={idx} 
                        elevation={0}
                        sx={{ 
                            p: 1.5, 
                            bgcolor: '#FFFFFF', 
                            borderRadius: '12px', 
                            border: '1px solid #F5F5F7',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            transition: 'all 0.2s ease',
                            "&:hover": { bgcolor: '#F5F5F7' }
                        }}
                      >
                        <DescriptionOutlined sx={{ color: '#0071E3', fontSize: 18 }} />
                        <Typography sx={{ flexGrow: 1, fontSize: '0.85rem', fontWeight: 600, color: '#1D1D1F', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {file.name || file.document?.split("/").pop()}
                        </Typography>
                        <IconButton 
                            size="small" 
                            onClick={() => {
                                const filesCopy = [...formik.values.documents];
                                filesCopy.splice(idx, 1);
                                formik.setFieldValue("documents", filesCopy);
                            }}
                            sx={{ color: '#8E8E93' }}
                        >
                            <CloseOutlined fontSize="small" />
                        </IconButton>
                      </Paper>
                    ))}
                  </Stack>
                )}
              </CardBody>
            </Card>

            {/* Launch Control */}
            <Card sx={{ bgcolor: '#0071E3', border: 'none', color: '#FFFFFF' }}>
                <CardBody sx={{ textAlign: 'center', py: 4 }}>
                    <Typography sx={{ opacity: 0.9, fontWeight: 500, mb: 3 }}>
                        Ready to establish this strategic initiative across the network?
                    </Typography>
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SaveOutlined />}
                        sx={{ 
                            bgcolor: '#FFFFFF', 
                            color: '#0071E3', 
                            borderRadius: '14px', 
                            py: 1.75, 
                            fontWeight: 700, 
                            textTransform: 'none',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            "&:hover": { bgcolor: '#F5F5F7', transform: 'translateY(-2px)' }
                        }}
                    >
                        {isEdit ? "Synchronize Updates" : "Finalize & Broadcast"}
                    </Button>
                </CardBody>
            </Card>
          </Grid>
        </Grid>
      </form>
    </PageShell>
  );
};

export default CreateEventsPage;
