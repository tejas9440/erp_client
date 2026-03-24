import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    IconButton,
    TextField,
    Typography,
    Tooltip,
    Stack,
    Grid,
    CircularProgress,
    InputAdornment,
    Divider
} from "@mui/material";
import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import { 
    AddCircleOutline, 
    DeleteOutline, 
    EventOutlined, 
    AccessTimeOutlined,
    DescriptionOutlined,
    NotesOutlined,
    SaveOutlined,
    ArrowBackIosNewOutlined,
    HistoryEduOutlined
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { createPlannerAction, getPlannerAction, updatePlannerAction } from "../../Redux/Action/eventplannerAction";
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
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.9rem',
    color: '#6E6E73',
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
};

const CreateEventPlannerPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const event = location.state?.event;
    const [loading, setLoading] = useState(false);

    const validationSchema = Yup.object({
        eventName: Yup.string().required("Institutional event nomenclature is required"),
        date: Yup.date().required("Scheduled date is required"),
        subEvents: Yup.array().of(
            Yup.object({
                description: Yup.string().required("Activity description is required"),
                startTime: Yup.string().required("Commencement time is required"),
                endTime: Yup.string()
                    .required("Conclusion time is required")
                    .test(
                        "is-after-start",
                        "Conclusion must succeed commencement",
                        function (value) {
                            const { startTime } = this.parent;
                            if (!startTime || !value) return true;
                            return value > startTime;
                        }
                    ),
                remarks: Yup.string(),
            })
        ),
    });

    const formik = useFormik({
        initialValues: {
            eventName: "",
            date: "",
            subEvents: [
                { description: "", startTime: "", endTime: "", remarks: "" },
            ],
        },
        validationSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                if (event?.id) {
                    await dispatch(updatePlannerAction({ id: event.id, data: values })).unwrap();
                } else {
                    await dispatch(createPlannerAction(values)).unwrap();
                }
                await dispatch(getPlannerAction()).unwrap();
                navigate(-1);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        },
        enableReinitialize: true
    });

    useEffect(() => {
        if (event) {
            formik.setValues({
                eventName: event.eventName || "",
                date: event.date ? new Date(event.date).toISOString().split("T")[0] : "",
                subEvents:
                    event.subEvents?.length > 0
                        ? event.subEvents.map((se) => ({
                            id: se.id,
                            description: se.description || "",
                            startTime: se.startTime || "",
                            endTime: se.endTime || "",
                            remarks: se.remarks || "",
                        }))
                        : [{ description: "", startTime: "", endTime: "", remarks: "" }],
            });
        }
    }, [event]);

    return (
        <PageShell>
            <PageHeader
                title={event ? "Refine Event Itinerary" : "Initialize Event Protocol"}
                subtitle="Configure the administrative schedule and sequence of activities for institutional events."
                actions={
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIosNewOutlined sx={{ fontSize: 14 }} />}
                        onClick={() => navigate(-1)}
                        sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, px: 3, border: '1px solid #E5E5E5', color: '#1D1D1F' }}
                    >
                        Back
                    </Button>
                }
            />

            <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4 }}>
                <form onSubmit={formik.handleSubmit}>
                    <Card sx={{ mb: 4 }}>
                        <CardBody sx={{ p: 4 }}>
                            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{ 
                                    width: 48, 
                                    height: 48, 
                                    borderRadius: '14px', 
                                    bgcolor: 'rgba(0,113,227,0.05)', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center' 
                                }}>
                                    <HistoryEduOutlined sx={{ color: '#0071E3' }} />
                                </Box>
                                <Box>
                                    <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Primary Configuration</Typography>
                                    <Typography sx={{ color: '#86868B', fontSize: '0.85rem' }}>Core parameters for event organizational flow</Typography>
                                </Box>
                            </Box>

                            <Grid container spacing={3}>
                                <Grid item xs={12} md={8}>
                                    <TextField
                                        fullWidth
                                        label="Event Nomenclature"
                                        name="eventName"
                                        placeholder="e.g. Annual Symposium on Advanced Engineering"
                                        value={formik.values.eventName}
                                        onChange={formik.handleChange}
                                        error={formik.touched.eventName && Boolean(formik.errors.eventName)}
                                        helperText={formik.touched.eventName && formik.errors.eventName}
                                        sx={fieldStyle}
                                    />
                                </Grid>
                                <Grid item xs={12} md={4}>
                                    <TextField
                                        fullWidth
                                        type="date"
                                        label="Scheduled Date"
                                        name="date"
                                        InputLabelProps={{ shrink: true }}
                                        value={formik.values.date}
                                        onChange={formik.handleChange}
                                        error={formik.touched.date && Boolean(formik.errors.date)}
                                        helperText={formik.touched.date && formik.errors.date}
                                        sx={fieldStyle}
                                    />
                                </Grid>
                            </Grid>
                        </CardBody>
                    </Card>

                    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <AccessTimeOutlined sx={{ color: '#0071E3' }} />
                            <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: '#1D1D1F' }}>Chronological Sequence</Typography>
                        </Box>
                        <Typography sx={{ bgcolor: '#F5F5F7', px: 2, py: 0.5, borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, color: '#6E6E73' }}>
                            {formik.values.subEvents.length} Program {formik.values.subEvents.length === 1 ? 'Phase' : 'Phases'}
                        </Typography>
                    </Box>

                    <FormikProvider value={formik}>
                        <FieldArray
                            name="subEvents"
                            render={(arrayHelpers) => (
                                <Stack spacing={3}>
                                    {formik.values.subEvents.map((subEvent, index) => {
                                        const getDurationInMinutes = (start, end) => {
                                            if (!start || !end) return "";
                                            const [startH, startM] = start.split(":").map(Number);
                                            const [endH, endM] = end.split(":").map(Number);
                                            let duration = (endH * 60 + endM) - (startH * 60 + startM);
                                            if (duration < 0) duration += 24 * 60;
                                            return `${duration} minutes`;
                                        };

                                        const durationText = getDurationInMinutes(subEvent.startTime, subEvent.endTime);
                                        const isLast = index === formik.values.subEvents.length - 1;

                                        return (
                                            <Card key={index} sx={{ border: '1px solid #E5E5E5', boxShadow: 'none' }}>
                                                <CardBody sx={{ p: 4 }}>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                            <Box sx={{ 
                                                                width: 28, 
                                                                height: 28, 
                                                                borderRadius: '8px', 
                                                                bgcolor: '#1D1D1F', 
                                                                color: '#FFFFFF', 
                                                                display: 'flex', 
                                                                alignItems: 'center', 
                                                                justifyContent: 'center',
                                                                fontSize: '0.75rem',
                                                                fontWeight: 700
                                                            }}>
                                                                {index + 1}
                                                            </Box>
                                                            <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#1D1D1F' }}>Phase Definition</Typography>
                                                        </Box>
                                                        {formik.values.subEvents.length > 1 && (
                                                            <IconButton 
                                                                size="small" 
                                                                onClick={() => arrayHelpers.remove(index)}
                                                                sx={{ color: '#FF3B30', bgcolor: 'rgba(255, 59, 48, 0.05)', '&:hover': { bgcolor: 'rgba(255, 59, 48, 0.1)' } }}
                                                            >
                                                                <DeleteOutline fontSize="small" />
                                                            </IconButton>
                                                        )}
                                                    </Box>

                                                    <Grid container spacing={3}>
                                                        <Grid item xs={12}>
                                                            <TextField
                                                                fullWidth
                                                                label="Activity Description"
                                                                name={`subEvents[${index}].description`}
                                                                placeholder="Detail the objectives and participants of this phase..."
                                                                value={subEvent.description}
                                                                onChange={formik.handleChange}
                                                                multiline
                                                                minRows={2}
                                                                error={formik.touched.subEvents?.[index]?.description && Boolean(formik.errors.subEvents?.[index]?.description)}
                                                                sx={fieldStyle}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={4}>
                                                            <TextField
                                                                fullWidth
                                                                type="time"
                                                                label="Commencement"
                                                                name={`subEvents[${index}].startTime`}
                                                                InputLabelProps={{ shrink: true }}
                                                                value={subEvent.startTime}
                                                                onChange={formik.handleChange}
                                                                error={formik.touched.subEvents?.[index]?.startTime && Boolean(formik.errors.subEvents?.[index]?.startTime)}
                                                                sx={fieldStyle}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={4}>
                                                            <TextField
                                                                fullWidth
                                                                type="time"
                                                                label="Conclusion"
                                                                name={`subEvents[${index}].endTime`}
                                                                InputLabelProps={{ shrink: true }}
                                                                value={subEvent.endTime}
                                                                onChange={formik.handleChange}
                                                                error={formik.touched.subEvents?.[index]?.endTime && Boolean(formik.errors.subEvents?.[index]?.endTime)}
                                                                sx={fieldStyle}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={4}>
                                                            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                                                <Typography sx={{ fontSize: '0.75rem', color: '#6E6E73', mb: 0.5, px: 1 }}>Calculated Duration</Typography>
                                                                <Box sx={{ 
                                                                    height: 56, 
                                                                    borderRadius: '12px', 
                                                                    bgcolor: '#F5F5F7', 
                                                                    display: 'flex', 
                                                                    alignItems: 'center', 
                                                                    px: 2,
                                                                    color: durationText ? '#1D1D1F' : '#86868B',
                                                                    fontSize: '0.9rem',
                                                                    fontWeight: 600,
                                                                    border: '1px solid transparent' 
                                                                }}>
                                                                    {durationText || "Pending sequence data"}
                                                                </Box>
                                                            </Box>
                                                        </Grid>

                                                        <Grid item xs={12}>
                                                            <TextField
                                                                fullWidth
                                                                label="Administrative Remarks"
                                                                name={`subEvents[${index}].remarks`}
                                                                placeholder="Logistical considerations or specific requirements..."
                                                                value={subEvent.remarks}
                                                                onChange={formik.handleChange}
                                                                sx={fieldStyle}
                                                            />
                                                        </Grid>
                                                    </Grid>
                                                </CardBody>
                                            </Card>
                                        );
                                    })}

                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        startIcon={<AddCircleOutline />}
                                        onClick={() => arrayHelpers.push({ description: "", startTime: "", endTime: "", remarks: "" })}
                                        sx={{ 
                                            py: 2, 
                                            borderRadius: '16px', 
                                            borderStyle: 'dashed', 
                                            borderWidth: '2px',
                                            borderColor: '#E5E5E5',
                                            color: '#6E6E73',
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            '&:hover': {
                                                borderColor: '#0071E3',
                                                bgcolor: 'rgba(0,113,227,0.02)',
                                                color: '#0071E3'
                                            }
                                        }}
                                    >
                                        Insert Sequential Program Phase
                                    </Button>
                                </Stack>
                            )}
                        />
                    </FormikProvider>

                    <Stack direction="row" spacing={2} sx={{ mt: 6, mb: 8 }}>
                        <Button
                            fullWidth
                            variant="text"
                            size="large"
                            onClick={() => navigate(-1)}
                            sx={{ borderRadius: '14px', textTransform: 'none', fontWeight: 600, py: 1.75, color: '#86868B' }}
                        >
                            Cancel
                        </Button>
                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading}
                            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveOutlined />}
                            sx={{ 
                                py: 1.75, 
                                borderRadius: '14px', 
                                bgcolor: '#0071E3', 
                                textTransform: 'none', 
                                fontWeight: 700,
                                boxShadow: '0 8px 24px rgba(0, 113, 227, 0.2)',
                                "&:hover": { bgcolor: '#0077ED', transform: 'translateY(-1px)' }
                            }}
                        >
                            {event ? "Update Protocol" : "Initialize Protocol"}
                        </Button>
                    </Stack>
                </form>
            </Box>
        </PageShell>
    );
};

export default CreateEventPlannerPage;
