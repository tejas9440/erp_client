
import { useEffect, useState } from 'react';
import {
    Box,
    TextField,
    Typography,
    Button,
    Autocomplete,
    Snackbar,
    Alert,
    Chip,
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { getfacultiesAction, getTaskCategoryAction } from '../../Redux/Action/supportDataAction';
import { createTask } from '../../Redux/Action/taskActions';

const fieldStyle = {
  width: '100%',
  minWidth: '200px',
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: '#F5F5F7',
    transition: 'all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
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
    fontSize: '0.9rem',
    color: '#6E6E73',
    fontWeight: 500,
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
  '& .MuiInputBase-input': {
    fontSize: '0.9375rem',
    fontWeight: 500,
    color: '#1D1D1F',
  }
};

export default function QuickTask({ setdopen }) {
    const dispatch = useDispatch();
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        dispatch(getfacultiesAction());
        dispatch(getTaskCategoryAction());
    }, [dispatch]);

    const categories = useSelector((state) => state.supportData?.taskCategory?.data || []);
    const faculties = useSelector((state) => state.supportData?.faculties?.data || []);

    const formik = useFormik({
        initialValues: {
            taskName: '',
            description: '‎ ',
            dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            scheduleStart: new Date(),
            scheduleEnd: new Date(Date.now() + 12 * 60 * 60 * 1000),
            priority: 'MEDIUM',
            category: null,
            assignedUsers: [],
        },
        validationSchema: Yup.object({
            taskName: Yup.string().required('Strategic assignment nomenclature is required'),
            category: Yup.object().nullable().required('Functional category is required'),
            assignedUsers: Yup.array().min(1, 'Assign at least one clinical steward'),
        }),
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

                dispatch(createTask(payload));
                setSnackbar({ open: true, message: 'Institutional directive established.', severity: 'success' });
                resetForm();
                setTimeout(() => setdopen(false), 800);
            } catch (err) {
                setSnackbar({
                    open: true,
                    message: err?.response?.data?.message || 'Strategic failure in communication',
                    severity: 'error',
                });
            }
        },
    });

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ bgcolor: '#ffffff', p: 5, borderRadius: '24px', border: '1px solid #E5E5E5', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', maxWidth: 600 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1D1D1F', mb: 1, letterSpacing: '-0.02em' }}>
                    Quick Directive Initiation
                </Typography>
                <Typography variant="body2" sx={{ color: '#86868B', mb: 4, fontWeight: 500 }}>
                    Rapidly establish a new strategic assignment and broadcast to the clinical team.
                </Typography>
                
                <form onSubmit={formik.handleSubmit}>
                    <TextField
                        fullWidth
                        label="Assignment Name"
                        name="taskName"
                        placeholder="Establish tactical goal brief..."
                        value={formik.values.taskName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.taskName && Boolean(formik.errors.taskName)}
                        helperText={formik.touched.taskName && formik.errors.taskName}
                        multiline
                        minRows={3}
                        maxRows={6}
                        sx={{ ...fieldStyle, mb: 3 }}
                    />

                    <Box display="grid" gap={3} sx={{ mb: 4 }}>
                        <Autocomplete
                            options={categories}
                            getOptionLabel={(option) => option.name}
                            value={formik.values.category}
                            onChange={(_, value) => formik.setFieldValue('category', value)}
                            isOptionEqualToValue={(o,v) => o?.id === v?.id}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Category"
                                    name="category"
                                    error={formik.touched.category && Boolean(formik.errors.category)}
                                    helperText={formik.touched.category && formik.errors.category}
                                    sx={fieldStyle}
                                />
                            )}
                        />
                        <Autocomplete
                            multiple
                            options={faculties}
                            getOptionLabel={(o) => o?.fullName || ''}
                            value={formik.values.assignedUsers}
                            onChange={(_, value) => formik.setFieldValue('assignedUsers', value)}
                            isOptionEqualToValue={(o,v) => o?.id === v?.id}
                            renderTags={(value, getTagProps) =>
                                value.map((option, index) => (
                                    <Chip
                                        {...getTagProps({ index })}
                                        key={option.id||index}
                                        label={option.fullName}
                                        size="small"
                                        sx={{
                                            backgroundColor: 'rgba(0,113,227,0.08)',
                                            color: '#0071E3',
                                            fontWeight: 700,
                                            borderRadius: '8px',
                                            border: '1px solid rgba(0,113,227,0.1)'
                                        }}
                                    />
                                ))
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Assigned To"
                                    name="assignedUsers"
                                    error={formik.touched.assignedUsers && Boolean(formik.errors.assignedUsers)}
                                    helperText={formik.touched.assignedUsers && formik.errors.assignedUsers}
                                    sx={fieldStyle}
                                />
                            )}
                        />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 2, borderTop: '1px solid #F5F5F7' }}>
                        <Button 
                            type="button" 
                            variant="text" 
                            sx={{
                                color: '#86868B',
                                fontWeight: 600,
                                textTransform: 'none',
                                borderRadius: '10px',
                                px: 3,
                                "&:hover": { bgcolor: '#F5F5F7', color: '#1D1D1F' }
                            }} 
                            onClick={() => setdopen(false)}
                        >
                            Dismiss
                        </Button>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            disableElevation
                            sx={{
                                backgroundColor: '#0071E3',
                                color: '#ffffff',
                                fontWeight: 800,
                                borderRadius: '12px',
                                textTransform: 'none',
                                px: 5,
                                py: 1.25,
                                fontSize: '0.95rem',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    backgroundColor: '#0077ED',
                                    transform: 'translateY(-1px)',
                                    boxShadow: '0 4px 12px rgba(0,113,227,0.2)'
                                },
                            }}
                        >
                            Broadcast Directive
                        </Button>
                    </Box>
                </form>

                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={4000}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                >
                    <Alert
                        onClose={() => setSnackbar({ ...snackbar, open: false })}
                        severity={snackbar.severity}
                        sx={{ borderRadius: '12px', bgcolor: snackbar.severity === 'success' ? '#34C759' : '#FF3B30', color: '#fff', fontWeight: 600 }}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>
            </Box>
        </LocalizationProvider>
    );
}