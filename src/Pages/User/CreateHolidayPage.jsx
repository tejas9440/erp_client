import React, { useEffect, useState } from "react";
import { 
  Button, 
  Box, 
  TextField, 
  Typography, 
  Stack, 
  InputAdornment,
  CircularProgress
} from "@mui/material";
import { 
  EventOutlined, 
  DateRangeOutlined, 
  ArrowBackIosNewOutlined,
  SaveOutlined
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { createHolidayAction, updateHolidayAction } from "../../Redux/Action/holidayActions";
import { useLocation, useNavigate } from "react-router-dom";
import { PageShell, PageHeader, Card, CardBody } from "../../Components/UI";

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
    '&.Mui-disabled': {
        backgroundColor: '#F5F5F7',
        color: '#86868B',
    }
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.9rem',
    color: '#6E6E73',
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
};

const CreateHolidayPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    const [prefill, setPrefill] = useState({
        name: "",
        startdate: "",
        enddate: "",
        totaldays: 0,
    });

    useEffect(() => {
        if (location.state) {
            const state = location.state;
            setPrefill({
                name: state.name || "",
                startdate: state.startdate
                    ? new Date(state.startdate).toISOString().split("T")[0]
                    : "",
                enddate: state.enddate
                    ? new Date(state.enddate).toISOString().split("T")[0]
                    : "",
                totaldays: state.totaldays || 0,
            });
        }
    }, [location.state]);

    const validationSchema = yup.object({
        name: yup.string().required("Institutional holiday name is required"),
        startdate: yup.date().required("Commencement date is required").typeError("Invalid date format"),
        enddate: yup.date().required("Conclusion date is required").typeError("Invalid date format").min(yup.ref("startdate"), "Conclusion cannot precede commencement"),
    });

    const formik = useFormik({
        initialValues: prefill,
        enableReinitialize: true,
        validationSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                if (location.state) {
                    await dispatch(updateHolidayAction({ id: location.state.id, payload: values })).unwrap();
                } else {
                    await dispatch(createHolidayAction(values)).unwrap();
                }
                navigate("/holidays");
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
    });

    useEffect(() => {
        const { startdate, enddate } = formik.values;
        if (startdate && !enddate) {
            formik.setFieldValue("enddate", startdate);
        }
        if (startdate && enddate) {
            const start = new Date(startdate);
            const end = new Date(enddate);
            const diffTime = end.getTime() - start.getTime();
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
            formik.setFieldValue("totaldays", diffDays > 0 ? diffDays : 0);
        } else {
            formik.setFieldValue("totaldays", 0);
        }
    }, [formik.values.startdate, formik.values.enddate]);

    return (
        <PageShell>
            <PageHeader 
                title={location.state ? "Refine Institutional Holiday" : "Establish New Holiday"}
                subtitle="Configure institutional closures and academic breaks for the current calendar year."
                actions={
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIosNewOutlined sx={{ fontSize: 14 }} />}
                        onClick={() => navigate("/holidays")}
                        sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, px: 3, border: '1px solid #E5E5E5', color: '#1D1D1F' }}
                    >
                        Back to List
                    </Button>
                }
            />

            <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
                <Card>
                    <CardBody sx={{ p: 5 }}>
                        <Stack spacing={4}>
                            <Box sx={{ textAlign: 'center', mb: 1 }}>
                                <Box sx={{ 
                                    width: 64, 
                                    height: 64, 
                                    borderRadius: '20px', 
                                    bgcolor: 'rgba(0,113,227,0.05)', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 2
                                }}>
                                    <EventOutlined sx={{ color: '#0071E3', fontSize: 32 }} />
                                </Box>
                                <Typography sx={{ fontWeight: 700, fontSize: '1.25rem' }}>Holiday Parameters</Typography>
                                <Typography sx={{ color: '#86868B', fontSize: '0.875rem' }}>Define the scope and nomenclature of the closure</Typography>
                            </Box>

                            <TextField
                                fullWidth
                                label="Institutional Holiday Name"
                                name="name"
                                placeholder="e.g. Winter Semester Break"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                                sx={fieldStyle}
                            />

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Commencement Date"
                                        type="date"
                                        name="startdate"
                                        InputLabelProps={{ shrink: true }}
                                        value={formik.values.startdate}
                                        onChange={formik.handleChange}
                                        error={formik.touched.startdate && Boolean(formik.errors.startdate)}
                                        sx={fieldStyle}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Conclusion Date"
                                        type="date"
                                        name="enddate"
                                        InputLabelProps={{ shrink: true }}
                                        value={formik.values.enddate}
                                        onChange={formik.handleChange}
                                        error={formik.touched.enddate && Boolean(formik.errors.enddate)}
                                        sx={fieldStyle}
                                    />
                                </Grid>
                            </Grid>

                            <TextField
                                fullWidth
                                label="Aggregate Duration (Days)"
                                name="totaldays"
                                value={formik.values.totaldays}
                                disabled
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <DateRangeOutlined sx={{ fontSize: 18, color: '#86868B' }} />
                                        </InputAdornment>
                                    )
                                }}
                                sx={fieldStyle}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={formik.handleSubmit}
                                disabled={loading}
                                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SaveOutlined />}
                                sx={{ 
                                    py: 1.75, 
                                    fontWeight: 700, 
                                    borderRadius: '14px', 
                                    bgcolor: '#0071E3', 
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    boxShadow: '0 8px 24px rgba(0, 113, 227, 0.2)',
                                    "&:hover": { bgcolor: '#0077ED', transform: 'translateY(-1px)' }
                                }}
                            >
                                {location.state ? "Synchronize Updates" : "Establish Holiday"}
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
            </Box>
        </PageShell>
    );
};

export default CreateHolidayPage;
