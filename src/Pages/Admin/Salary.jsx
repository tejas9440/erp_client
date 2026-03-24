import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Grid,
  Typography,
  CircularProgress,
  InputAdornment,
  Stack,
  Box,
} from "@mui/material";
import {
  AccountBalanceWallet,
  Payments,
  ArrowBack,
  Save,
  PriceCheck,
} from "@mui/icons-material";
import { addsalaryAction, getsalaryAction, updatesalaryAction } from "../../Redux/Action/userActions";
import { PageShell, PageHeader, Card, CardBody, CardHeader } from "../../Components/UI";

const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: '#f9f9fb',
    },
    '&.Mui-focused': {
      backgroundColor: '#ffffff',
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

const AddSalaryForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = location.state || {};

    const [loading, setLoading] = useState(false);
    const [initialValues, setInitialValues] = useState({
        totalsalary: "",
        basicpay: "",
        DA: "",
        houserend: "",
        specialallownce: "",
    });
    const [salaryId, setSalaryId] = useState(null);

    const validationSchema = Yup.object({
        totalsalary: Yup.number().typeError("Must be a number").required("Total Salary is required"),
        basicpay: Yup.number().typeError("Must be a number").nullable(),
        DA: Yup.number().typeError("Must be a number").nullable(),
        houserend: Yup.number().typeError("Must be a number").nullable(),
        specialallownce: Yup.number().typeError("Must be a number").nullable(),
    });

    useEffect(() => {
        if (id) {
            setLoading(true);
            dispatch(getsalaryAction(id))
                .unwrap()
                .then((res) => {
                    const salary = res?.data?.[0];
                    if (salary) {
                        setSalaryId(salary.id);
                        setInitialValues({
                            totalsalary: salary.totalsalary ?? "",
                            basicpay: salary.basicpay ?? "",
                            DA: salary.DA ?? "",
                            houserend: salary.houserend ?? "",
                            specialallownce: salary.specialallownce ?? "",
                        });
                    } else {
                        setSalaryId(null);
                        setInitialValues({
                            totalsalary: "",
                            basicpay: "",
                            DA: "",
                            houserend: "",
                            specialallownce: "",
                        });
                    }
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [id, dispatch]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues,
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            if (!id) {
                alert("UserId not found in navigation state");
                return;
            }
            setSubmitting(true);
            try {
                const payload = { ...values, userId: id };
                if (salaryId) {
                    await dispatch(updatesalaryAction(payload)).unwrap();
                } else {
                    await dispatch(addsalaryAction(payload)).unwrap();
                }
                navigate(-1);
            } catch (err) {
                console.error("Failed to save salary:", err);
            } finally {
                setSubmitting(false);
            }
        },
    });

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress thickness={4} size={48} sx={{ color: '#0071E3' }} />
            </Box>
        );
    }

    const isEditMode = !!salaryId;

    return (
        <PageShell>
            <PageHeader
                title={isEditMode ? "Manage Remuneration" : "Define Compensation"}
                subtitle="Configure salary structure including basic pay, allowances, and statutory benefits for payroll processing."
                actions={
                  <Button
                    variant="outlined"
                    onClick={() => navigate(-1)}
                    startIcon={<ArrowBack />}
                    sx={{ borderRadius: '10px', textTransform: 'none' }}
                  >
                    Back to Staff
                  </Button>
                }
            />

            <form onSubmit={formik.handleSubmit}>
                <Grid container spacing={4}>
                    <Grid item xs={12} lg={8}>
                        <Card>
                            <CardHeader 
                                title="Salary Composition" 
                                subtitle="Breakdown of fixed and variable pay components."
                                avatar={<Payments sx={{ color: '#0071E3' }} />}
                            />
                            <CardBody>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Basic Pay"
                                            name="basicpay"
                                            value={formik.values.basicpay}
                                            onChange={formik.handleChange}
                                            error={formik.touched.basicpay && Boolean(formik.errors.basicpay)}
                                            helperText={formik.touched.basicpay && formik.errors.basicpay}
                                            sx={fieldStyle}
                                            InputProps={{
                                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Dearness Allowance (DA)"
                                            name="DA"
                                            value={formik.values.DA}
                                            onChange={formik.handleChange}
                                            error={formik.touched.DA && Boolean(formik.errors.DA)}
                                            helperText={formik.touched.DA && formik.errors.DA}
                                            sx={fieldStyle}
                                            InputProps={{
                                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="House Rent Allowance (HRA)"
                                            name="houserend"
                                            value={formik.values.houserend}
                                            onChange={formik.handleChange}
                                            error={formik.touched.houserend && Boolean(formik.errors.houserend)}
                                            helperText={formik.touched.houserend && formik.errors.houserend}
                                            sx={fieldStyle}
                                            InputProps={{
                                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Special Allowance"
                                            name="specialallownce"
                                            value={formik.values.specialallownce}
                                            onChange={formik.handleChange}
                                            error={formik.touched.specialallownce && Boolean(formik.errors.specialallownce)}
                                            helperText={formik.touched.specialallownce && formik.errors.specialallownce}
                                            sx={fieldStyle}
                                            InputProps={{
                                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </CardBody>
                        </Card>

                        <Card sx={{ mt: 3, bgcolor: '#f5f5f7', border: 'none' }}>
                            <CardBody>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Box sx={{ p: 1, borderRadius: '8px', bgcolor: 'rgba(0, 113, 227, 0.1)' }}>
                                        <PriceCheck sx={{ color: '#0071E3' }} />
                                    </Box>
                                    <Box>
                                        <Typography variant="body2" color="text.secondary">Total Monthly Compensation</Typography>
                                        <Typography variant="h6" fontWeight={700}>
                                            ₹{Number(formik.values.totalsalary || 0).toLocaleString('en-IN')}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </CardBody>
                        </Card>
                    </Grid>

                    <Grid item xs={12} lg={4}>
                        <Card sx={{ bgcolor: '#0071E3', border: 'none', position: 'sticky', top: 24 }}>
                            <CardBody sx={{ color: '#ffffff' }}>
                                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <AccountBalanceWallet fontSize="small" /> Cost-to-Company
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8, mb: 3 }}>
                                    Ensure the total salary accurately reflects the gross amount before deductions.
                                </Typography>
                                
                                <TextField
                                    fullWidth
                                    label="Gross Total Salary"
                                    name="totalsalary"
                                    value={formik.values.totalsalary}
                                    onChange={formik.handleChange}
                                    error={formik.touched.totalsalary && Boolean(formik.errors.totalsalary)}
                                    helperText={formik.touched.totalsalary && formik.errors.totalsalary}
                                    sx={{
                                        ...fieldStyle,
                                        '& .MuiOutlinedInput-root': {
                                            ...fieldStyle['& .MuiOutlinedInput-root'],
                                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                                            color: '#ffffff',
                                            '& input': { color: '#ffffff' },
                                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                                            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                                        },
                                        '& .MuiInputLabel-root': {
                                            color: 'rgba(255, 255, 255, 0.7)',
                                            '&.Mui-focused': { color: '#ffffff' },
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start" sx={{ '& .MuiTypography-root': { color: '#ffffff' } }}>₹</InputAdornment>,
                                    }}
                                />

                                <Button
                                    fullWidth
                                    type="submit"
                                    variant="contained"
                                    disabled={formik.isSubmitting}
                                    startIcon={formik.isSubmitting ? <CircularProgress size={20} color="inherit" /> : <Save />}
                                    sx={{
                                        mt: 3,
                                        bgcolor: '#ffffff',
                                        color: '#0071E3',
                                        borderRadius: '12px',
                                        py: 1.5,
                                        fontWeight: 700,
                                        textTransform: 'none',
                                        '&:hover': { bgcolor: '#f5f5f7' },
                                        '&.Mui-disabled': { bgcolor: 'rgba(255, 255, 255, 0.3)', color: 'rgba(255, 255, 255, 0.5)' }
                                    }}
                                >
                                    {isEditMode ? "Update Details" : "Finalize Structure"}
                                </Button>
                            </CardBody>
                        </Card>
                    </Grid>
                </Grid>
            </form>
        </PageShell>
    );
};

export default AddSalaryForm;

