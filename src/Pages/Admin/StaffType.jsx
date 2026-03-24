import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { Edit, Delete, Add, Category, Apartment, Attribution, Layers, History, Close } from "@mui/icons-material";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import {
  createstafftypeAction,
  deletestafftypeAction,
  getdepartmentsAction,
  getdesignationsAction,
  getstafftypesAction,
  getTaskCategoryAction,
  updatestafftypeAction,
} from "../../Redux/Action/supportDataAction";
import * as Yup from "yup";
import { useParams } from "react-router-dom";
import {
  PageShell,
  PageHeader,
  Card,
  CardHeader,
  CardBody,
  EmptyState,
} from "../../Components/UI";

const typeLabels = {
  stafftype: "Staff Types",
  department: "Departments",
  designation: "Designations",
  category: "Categories",
};

const typeIcons = {
  stafftype: <Attribution sx={{ color: '#0071E3' }} />,
  department: <Apartment sx={{ color: '#0071E3' }} />,
  designation: <Category sx={{ color: '#0071E3' }} />,
  category: <Layers sx={{ color: '#0071E3' }} />,
};

const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: '#F5F5F7',
    transition: 'all 0.2s ease',
    border: '1px solid transparent',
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
    fontSize: '0.95rem',
    color: '#6E6E73',
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
};

const StaffType = () => {
  const { type } = useParams();
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { departments, designations, staffTypes, taskCategory } = useSelector(
    (state) => state.supportData,
  );

  const fetchData = () => {
    if (type === "stafftype") dispatch(getstafftypesAction());
    if (type === "department") dispatch(getdepartmentsAction());
    if (type === "designation") dispatch(getdesignationsAction());
    if (type === "category") dispatch(getTaskCategoryAction());
  };

  useEffect(() => {
    fetchData();
  }, [dispatch, type]);

  useEffect(() => {
    formik.resetForm();
    setEditId(null);
  }, [type]);

  const data =
    type === "stafftype"
      ? staffTypes
      : type === "department"
        ? departments
        : type === "designation"
          ? designations
          : type === "category"
            ? taskCategory
            : [];

  const formik = useFormik({
    initialValues: { name: "" },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Name is required")
        .min(3, "At least 3 characters"),
    }),
    onSubmit: (values, { resetForm }) => {
      const action = editId
        ? updatestafftypeAction({ id: editId, values, type })
        : createstafftypeAction({ values, type });
      dispatch(action)
        .unwrap()
        .then(() => {
          resetForm();
          setEditId(null);
          fetchData();
        })
        .catch((err) => console.error("Operation failed:", err));
    },
  });

  const handleDelete = () => {
    if (!deleteId) return;
    dispatch(deletestafftypeAction({ id: deleteId, type }))
      .unwrap()
      .then(() => {
        setDeleteId(null);
        fetchData();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  const pageTitle = typeLabels[type] || `Manage ${type}`;

  return (
    <PageShell>
      <PageHeader
        title={pageTitle}
        subtitle={`Maintain the organizational dictionary for ${pageTitle.toLowerCase()}. Active entries: ${data?.data?.length || 0}`}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1.5fr' }, gap: 4 }}>
        {/* ── Form Card ─────────────────────────────────────── */}
        <Box>
          <Card sx={{ position: 'sticky', top: 24 }}>
            <CardHeader
              title={editId ? `Modify ${typeLabels[type]?.slice(0, -1)}` : `New ${typeLabels[type]?.slice(0, -1)}`}
              subtitle={editId ? "Update the name of the selected entry." : "Create a new entry in your records."}
              avatar={typeIcons[type]}
            />
            <CardBody>
              <Stack spacing={3}>
                <TextField
                  id="stafftype-name-input"
                  fullWidth
                  label="Display Name"
                  placeholder={`e.g. ${type === 'department' ? 'Engineering' : type === 'designation' ? 'Senior Analyst' : 'Standard'}`}
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={!!formik.errors.name && formik.touched.name}
                  helperText={formik.touched.name && formik.errors.name}
                  sx={fieldStyle}
                />
                <Stack direction="row" spacing={2}>
                  <Button
                    id="stafftype-submit-btn"
                    fullWidth
                    variant="contained"
                    startIcon={editId ? <Edit /> : <Add />}
                    onClick={formik.handleSubmit}
                    sx={{
                      bgcolor: "#0071E3",
                      borderRadius: '12px',
                      textTransform: 'none',
                      py: 1.25,
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#0077ED" },
                    }}
                  >
                    {editId ? "Apply Changes" : "Create Entry"}
                  </Button>
                  {editId && (
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setEditId(null);
                        formik.resetForm();
                      }}
                      sx={{ 
                        borderRadius: '12px', 
                        textTransform: 'none',
                        color: '#6E6E73',
                        borderColor: '#E5E5E5' 
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </Stack>
              </Stack>
            </CardBody>
          </Card>
        </Box>

        {/* ── List Card ──────────────────────────────────────────── */}
        <Box>
          <Card noPad sx={{ border: '1px solid #E5E5E5', borderRadius: '16px', overflow: 'hidden' }}>
            <CardHeader 
              title="Active Directory" 
              subtitle="Browse and manage existing records"
              avatar={<History sx={{ color: '#0071E3' }} />}
              sx={{ borderBottom: '1px solid #F5F5F7', py: 2.5, px: 3 }}
            />
            <Box sx={{ p: 2 }}>
              {data?.data?.length ? (
                <Stack spacing={1}>
                  {data.data.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        bgcolor: editId === item.id ? "rgba(0, 113, 227, 0.05)" : "transparent",
                        border: `1px solid ${editId === item.id ? "#0071E3" : "transparent"}`,
                        borderRadius: "12px",
                        px: 2.5,
                        py: 1.5,
                        transition: "all 0.2s ease",
                        "&:hover": {
                          bgcolor: editId === item.id ? "rgba(0, 113, 227, 0.08)" : "#F5F5F7",
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.95rem",
                          fontWeight: 600,
                          color: editId === item.id ? "#0071E3" : "#1D1D1F",
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Box sx={{ display: "flex", gap: 0.5 }}>
                        <Tooltip title="Edit Entry" arrow>
                          <IconButton
                            id={`edit-${item.id}`}
                            size="small"
                            onClick={() => {
                              formik.setFieldValue("name", item.name);
                              setEditId(item.id);
                            }}
                            sx={{
                              color: editId === item.id ? "#0071E3" : "#8E8E93",
                              borderRadius: '8px',
                              "&:hover": { bgcolor: "rgba(0, 113, 227, 0.1)", color: "#0071E3" },
                            }}
                          >
                            <Edit sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Permanently" arrow>
                          <IconButton
                            id={`delete-${item.id}`}
                            size="small"
                            onClick={() => setDeleteId(item.id)}
                            sx={{
                              color: "#8E8E93",
                              borderRadius: '8px',
                              "&:hover": { bgcolor: "#FF3B3015", color: "#FF3B30" },
                            }}
                          >
                            <Delete sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <EmptyState
                  icon={<Layers sx={{ fontSize: 48, color: '#E5E5E5' }} />}
                  title="Empty Directory"
                  description={`No ${pageTitle.toLowerCase()} have been recorded yet.`}
                />
              )}
            </Box>
          </Card>
        </Box>
      </Box>

      {/* ── Delete Confirm Dialog ────────────────────────────────────── */}
      <Dialog 
        open={!!deleteId} 
        onClose={() => setDeleteId(null)}
        PaperProps={{
          sx: { borderRadius: '20px', p: 1, maxWidth: 400 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, pr: 6 }}>
          Confirm Deletion
          <IconButton
            onClick={() => setDeleteId(null)}
            sx={{ position: 'absolute', right: 16, top: 16, color: '#8E8E93' }}
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#1D1D1F' }}>
            Are you sure you want to permanently delete <strong>{data?.data?.find(i => i.id === deleteId)?.name}</strong>? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            fullWidth
            onClick={() => setDeleteId(null)}
            sx={{ color: '#6E6E73', fontWeight: 600, textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            id="delete-confirm-btn"
            fullWidth
            variant="contained"
            color="error"
            onClick={handleDelete}
            sx={{ 
              bgcolor: "#FF3B30", 
              borderRadius: '10px', 
              textTransform: 'none',
              fontWeight: 700,
              boxShadow: 'none',
              "&:hover": { bgcolor: "#E03126", boxShadow: 'none' } 
            }}
          >
            Delete Entry
          </Button>
        </DialogActions>
      </Dialog>
    </PageShell>
  );
};

export default StaffType;
