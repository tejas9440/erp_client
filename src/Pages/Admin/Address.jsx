import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  IconButton,
  Divider,
  Stack,
  Tooltip,
} from "@mui/material";
import {
  AddCircleOutline,
  RemoveCircleOutline,
  LocationOn,
  School,
  WorkHistory,
  Save,
  ArrowBack,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { addaddressAction, getprofileAction } from "../../Redux/Action/userActions";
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

const SaveUserProfile = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = location.state || {};

  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    if (!id) return;
    dispatch(getprofileAction(id))
      .unwrap()
      .then((res) => setProfileData(res.data))
      .catch((err) => console.error("Error fetching profile:", err));
  }, [dispatch, id]);

  const validationSchema = Yup.object({
    address: Yup.string().required("Address is required"),
    taluka: Yup.string().required("Taluka is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    pincode: Yup.string()
      .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
      .required("Pincode is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      address: profileData?.address?.address || "",
      taluka: profileData?.address?.taluka || "",
      city: profileData?.address?.city || "",
      state: profileData?.address?.state || "",
      pincode: profileData?.address?.pincode || "",
      qualifications: profileData?.qualifications?.length
        ? profileData.qualifications.map((q) => ({
          degreeName: q.degreeName,
          instituteName: q.instituteName,
          passingYear: q.passingYear,
          percentage: q.percentage || 0,
        }))
        : [{ degreeName: "", instituteName: "", passingYear: "", percentage: 0 }],
      experiences: profileData?.experiences?.length
        ? profileData.experiences.map((e) => ({
          organizationName: e.organizationName,
          designation: e.designation,
          startDate: new Date(e.startDate).toISOString().split("T")[0],
          endDate: new Date(e.endDate).toISOString().split("T")[0],
        }))
        : [{ organizationName: "", designation: "", startDate: "", endDate: "" }],
    },
    validationSchema,
    onSubmit: async (values) => {
      const payload = {
        userId: id,
        ...values
      };

      try {
        await dispatch(addaddressAction(payload)).unwrap();
        navigate(-1);
      } catch (err) {
        console.error("Save failed:", err);
      }
    },
  });

  return (
    <PageShell>
      <PageHeader
        title="Comprehensive User Profile"
        subtitle="Maintain residential, educational, and professional history recorded for organizational compliance."
        actions={
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            startIcon={<ArrowBack />}
            sx={{ borderRadius: '10px', textTransform: 'none' }}
          >
            Back to Users
          </Button>
        }
      />

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            {/* Address Information */}
            <Card sx={{ mb: 4 }}>
              <CardHeader 
                title="Residential Details" 
                subtitle="Current permanent address for formal communication."
                avatar={<LocationOn sx={{ color: '#0071E3' }} />}
              />
              <CardBody>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Street Address"
                      name="address"
                      value={formik.values.address}
                      onChange={formik.handleChange}
                      error={formik.touched.address && Boolean(formik.errors.address)}
                      helperText={formik.touched.address && formik.errors.address}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Taluka / Region"
                      name="taluka"
                      value={formik.values.taluka}
                      onChange={formik.handleChange}
                      error={formik.touched.taluka && Boolean(formik.errors.taluka)}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="City / Town"
                      name="city"
                      value={formik.values.city}
                      onChange={formik.handleChange}
                      error={formik.touched.city && Boolean(formik.errors.city)}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="State / Province"
                      name="state"
                      value={formik.values.state}
                      onChange={formik.handleChange}
                      error={formik.touched.state && Boolean(formik.errors.state)}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Postal Pincode"
                      name="pincode"
                      value={formik.values.pincode}
                      onChange={formik.handleChange}
                      error={formik.touched.pincode && Boolean(formik.errors.pincode)}
                      helperText={formik.touched.pincode && formik.errors.pincode}
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            {/* Qualifications */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 700 }}>
                  <School sx={{ color: '#0071E3' }} /> Academic Qualifications
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<AddCircleOutline />}
                  onClick={() => formik.setFieldValue("qualifications", [...formik.values.qualifications, { degreeName: "", instituteName: "", passingYear: "", percentage: 0 }])}
                  sx={{ borderRadius: '8px', textTransform: 'none', bgcolor: '#0071E3' }}
                >
                  Add Record
                </Button>
              </Box>

              {formik.values.qualifications.map((q, index) => (
                <Card key={index} sx={{ mb: 2, position: 'relative' }}>
                  {formik.values.qualifications.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        const newQual = [...formik.values.qualifications];
                        newQual.splice(index, 1);
                        formik.setFieldValue("qualifications", newQual);
                      }}
                      sx={{ position: 'absolute', top: 8, right: 8 }}
                    >
                      <RemoveCircleOutline fontSize="small" />
                    </IconButton>
                  )}
                  <CardBody>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Degree / Certification"
                          name={`qualifications[${index}].degreeName`}
                          value={q.degreeName}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="University / Institute"
                          name={`qualifications[${index}].instituteName`}
                          value={q.instituteName}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Passing Year"
                          name={`qualifications[${index}].passingYear`}
                          value={q.passingYear}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Percentage / GPA"
                          type="number"
                          name={`qualifications[${index}].percentage`}
                          value={q.percentage}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                    </Grid>
                  </CardBody>
                </Card>
              ))}
            </Box>

            {/* Experiences */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 700 }}>
                  <WorkHistory sx={{ color: '#0071E3' }} /> Professional Experience
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<AddCircleOutline />}
                  onClick={() => formik.setFieldValue("experiences", [...formik.values.experiences, { organizationName: "", designation: "", startDate: "", endDate: "" }])}
                  sx={{ borderRadius: '8px', textTransform: 'none', bgcolor: '#0071E3' }}
                >
                  Add Record
                </Button>
              </Box>

              {formik.values.experiences.map((e, index) => (
                <Card key={index} sx={{ mb: 2, position: 'relative' }}>
                  {formik.values.experiences.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        const newExp = [...formik.values.experiences];
                        newExp.splice(index, 1);
                        formik.setFieldValue("experiences", newExp);
                      }}
                      sx={{ position: 'absolute', top: 8, right: 8 }}
                    >
                      <RemoveCircleOutline fontSize="small" />
                    </IconButton>
                  )}
                  <CardBody>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Organization / Company"
                          name={`experiences[${index}].organizationName`}
                          value={e.organizationName}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Designation / Role"
                          name={`experiences[${index}].designation`}
                          value={e.designation}
                          onChange={formik.handleChange}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Employment Start"
                          type="date"
                          name={`experiences[${index}].startDate`}
                          value={e.startDate}
                          onChange={formik.handleChange}
                          InputLabelProps={{ shrink: true }}
                          sx={fieldStyle}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Employment End"
                          type="date"
                          name={`experiences[${index}].endDate`}
                          value={e.endDate}
                          onChange={formik.handleChange}
                          InputLabelProps={{ shrink: true }}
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
            <Card sx={{ bgcolor: '#0071E3', border: 'none', position: 'sticky', top: 24 }}>
              <CardBody sx={{ color: '#ffffff', textAlign: 'center' }}>
                <Typography sx={{ mb: 2, fontWeight: 500, opacity: 0.9 }}>Ready to save all profile updates?</Typography>
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  sx={{
                    bgcolor: '#ffffff',
                    color: '#0071E3',
                    borderRadius: '12px',
                    py: 1.5,
                    fontWeight: 700,
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#f5f5f7' },
                  }}
                >
                  Save Profile Changes
                </Button>
                <Typography sx={{ mt: 2, fontSize: '0.75rem', opacity: 0.7 }}>
                  All data will be securely stored and reflected in the user's official records.
                </Typography>
              </CardBody>
            </Card>
          </Grid>
        </Grid>
      </form>
    </PageShell>
  );
};

export default SaveUserProfile;
