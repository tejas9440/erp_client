import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Autocomplete,
  Tooltip,
  CircularProgress,
  Stack,
  Avatar as MuiAvatar,
  Divider,
  MenuItem,
} from "@mui/material";
import {
  CloudUpload,
  Badge,
  Business,
  HistoryEdu,
  Timer,
  Save,
  Close,
  Person,
  ContactMail,
  VpnKey,
  Work,
  Assignment,
  EventAvailable,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  getdepartmentsAction,
  getdesignationsAction,
  getshiftAction,
  getstafftypesAction,
  getfacultiesAction,
} from "../../Redux/Action/supportDataAction";
import {
  createuserfn,
  getsingleuserAction,
  updateuserAction,
} from "../../Redux/Action/userActions";
import { useLocation, useNavigate } from "react-router-dom";
import { clearUser } from "../../Redux/Slice/userSlice";
import {
  PageShell,
  PageHeader,
  Card,
  CardBody,
  CardHeader,
} from "../../Components/UI";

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
  "& .MuiInputBase-input": {
    fontSize: "0.9375rem",
    fontWeight: 600,
    color: "#1D1D1F",
  },
  "& .MuiSelect-select": {
    fontWeight: 600,
    color: "#1D1D1F",
  },
};

export default function CreateUserForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();

  const { departments, designations, shifts, staffTypes, faculties } =
    useSelector((state) => state.supportData);

  const { user, loading } = useSelector((state) => state.singleuser);

  const [profilePreview, setProfilePreview] = useState(null);
  const [adharPreview, setAdharPreview] = useState(null);
  const [panPreview, setPanPreview] = useState(null);

  useEffect(() => {
    dispatch(getdepartmentsAction());
    dispatch(getdesignationsAction());
    dispatch(getshiftAction());
    dispatch(getstafftypesAction());
    dispatch(getfacultiesAction());

    if (state?.id) {
      dispatch(getsingleuserAction(state.id));
    } else {
      dispatch(clearUser());
    }
  }, [state?.id, dispatch]);

  useEffect(() => {
    if (user && state?.id) {
      formik.setValues({
        fullName: user.fullName || "",
        dob: user.dob ? user.dob.split("T")[0] : "",
        mobileNumber: user.mobileNumber || "",
        secondaryMobile: user.secondaryMobile || "",
        email: user.email || "",
        password: "",
        departmentId: user.departmentId || "",
        designationId: user.designationId || "",
        staffTypeId: user.staffTypeId || "",
        shiftId: user.shiftId || "",
        adharNumber: user.adharNumber || "",
        panNumber: user.panNumber || "",
        joiningDate: user.joiningDate ? user.joiningDate.split("T")[0] : "",
        appointmentdate: user.appointmentdate
          ? user.appointmentdate.split("T")[0]
          : "",
        empCode: user.empCode || "",
        examCode: user.examCode || "",
        totalPublications: user.totalPublications || "",
        nchregistrationNumber: user.nchregistrationNumber || "",
        nchregistrationDate: user.nchregistrationDate
          ? user.nchregistrationDate.split("T")[0]
          : "",
        nchregistrationendDate: user.nchregistrationendDate
          ? user.nchregistrationendDate.split("T")[0]
          : "",
        stateRegistrationNumber: user.stateRegistrationNumber || "",
        stateRegistrationDate: user.stateRegistrationDate
          ? user.stateRegistrationDate.split("T")[0]
          : "",
        stateRegistrationendDate: user.stateRegistrationendDate
          ? user.stateRegistrationendDate.split("T")[0]
          : "",
        numberofCouncil: user.numberofCouncil || "",
        nameofCouncil: user.nameofCouncil || "",
        punchintime: user.punchintime || "",
        punchouttime: user.punchouttime || "",
        gracetime: user.gracetime || "",
        lateby: user.lateby || "",
        reportingManagerId: user.reportingManagerId || "",
        profileimage: user.profileimage || null,
        adharcard: user.adharcard || null,
        pancard: user.pancard || null,
      });
      if (user.profileimage)
        setProfilePreview({
          type: user.profileimage.endsWith(".pdf") ? "pdf" : "image",
          url: user.profileimage,
        });
      if (user.adharcard)
        setAdharPreview({
          type: user.adharcard.endsWith(".pdf") ? "pdf" : "image",
          url: user.adharcard,
        });
      if (user.pancard)
        setPanPreview({
          type: user.pancard.endsWith(".pdf") ? "pdf" : "image",
          url: user.pancard,
        });
    }
  }, [user, state?.id]);

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    dob: Yup.string().required("DOB is required"),
    mobileNumber: Yup.string().required("Mobile Number is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: state?.id
      ? Yup.string()
      : Yup.string()
          .min(6, "At least 6 chars")
          .required("Password is required"),
    departmentId: Yup.string().required("Department is required"),
    designationId: Yup.string().required("Designation is required"),
    staffTypeId: Yup.string().required("Staff Type is required"),
    shiftId: Yup.string().required("Shift is required"),
    joiningDate: Yup.string().required("Joining Date is required"),
  });

  const formik = useFormik({
    initialValues: {
      fullName: "",
      dob: "",
      mobileNumber: "",
      secondaryMobile: "",
      email: "",
      password: "",
      departmentId: "",
      designationId: "",
      staffTypeId: "",
      shiftId: "",
      adharNumber: "",
      panNumber: "",
      joiningDate: "",
      appointmentdate: "",
      empCode: "",
      examCode: "",
      totalPublications: "",
      nchregistrationNumber: "",
      nchregistrationDate: "",
      nchregistrationendDate: "",
      stateRegistrationNumber: "",
      stateRegistrationDate: "",
      stateRegistrationendDate: "",
      numberofCouncil: "",
      nameofCouncil: "",
      punchintime: "",
      punchouttime: "",
      gracetime: "",
      lateby: "",
      reportingManagerId: "",
      profileimage: null,
      adharcard: null,
      pancard: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });

      try {
        if (!state?.id) {
          await dispatch(createuserfn(formData)).unwrap();
        } else {
          await dispatch(
            updateuserAction({ formData, id: state?.id }),
          ).unwrap();
        }
        dispatch(clearUser());
        navigate("/users");
      } catch (err) {
        console.error("Submission failed:", err);
      }
    },
    enableReinitialize: true,
  });

  const handleFileChange = (e, field, setPreview) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      formik.setFieldValue(field, file);
      if (file.type.startsWith("image/")) {
        setPreview({ type: "image", url: URL.createObjectURL(file) });
      } else if (file.type === "application/pdf") {
        setPreview({ type: "pdf", url: URL.createObjectURL(file) });
      }
    }
  };

  if (loading && state?.id) {
    return (
      <PageShell>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
          }}
        >
          <CircularProgress thickness={5} size={48} sx={{ color: "#0071E3" }} />
        </Box>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title={state?.id ? "Update Member Profile" : "Register Team Member"}
        subtitle={
          state?.id
            ? "Synchronize organizational changes and credential updates."
            : "Initialize a new employee record within the central directory."
        }
        actions={
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            startIcon={<Close />}
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              px: 3,
              borderColor: "#E5E5E5",
              color: "#1D1D1F",
            }}
          >
            Discard Changes
          </Button>
        }
      />

      <form onSubmit={formik.handleSubmit} encType="multipart/form-data">
        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            <Card sx={{ mb: 4 }}>
              <CardHeader
                title="Identity Fundamentals"
                avatar={<Person sx={{ color: "#0071E3" }} />}
              />
              <CardBody>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Full Legal Name"
                      name="fullName"
                      placeholder="e.g. Johnathan Appleseed"
                      value={formik.values.fullName}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.fullName &&
                        Boolean(formik.errors.fullName)
                      }
                      helperText={
                        formik.touched.fullName && formik.errors.fullName
                      }
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Date of Birth"
                      type="date"
                      name="dob"
                      InputLabelProps={{ shrink: true }}
                      value={formik.values.dob}
                      onChange={formik.handleChange}
                      error={formik.touched.dob && Boolean(formik.errors.dob)}
                      helperText={formik.touched.dob && formik.errors.dob}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Secure Password"
                      type="text"
                      name="password"
                      placeholder={
                        state?.id ? "(Unchanged)" : "Create a strong password"
                      }
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.password &&
                        Boolean(formik.errors.password)
                      }
                      helperText={
                        formik.touched.password && formik.errors.password
                      }
                      sx={fieldStyle}
                      InputProps={{
                        startAdornment: (
                          <VpnKey
                            sx={{ mr: 1, color: "#8E8E93", fontSize: 18 }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Business Email"
                      name="email"
                      placeholder="name@organization.com"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.email && Boolean(formik.errors.email)
                      }
                      helperText={formik.touched.email && formik.errors.email}
                      sx={fieldStyle}
                      InputProps={{
                        startAdornment: (
                          <ContactMail
                            sx={{ mr: 1, color: "#8E8E93", fontSize: 18 }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Primary Mobile"
                      name="mobileNumber"
                      placeholder="+91 00000 00000"
                      value={formik.values.mobileNumber}
                      onChange={formik.handleChange}
                      error={
                        formik.touched.mobileNumber &&
                        Boolean(formik.errors.mobileNumber)
                      }
                      helperText={
                        formik.touched.mobileNumber &&
                        formik.errors.mobileNumber
                      }
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Recovery Contact"
                      name="secondaryMobile"
                      value={formik.values.secondaryMobile}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            <Card sx={{ mb: 4 }}>
              <CardHeader
                title="Professional Assignment"
                avatar={<Work sx={{ color: "#0071E3" }} />}
              />
              <CardBody>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Autocomplete
                      options={departments?.data || []}
                      getOptionLabel={(opt) => opt.name || ""}
                      value={
                        departments?.data?.find(
                          (d) => d.id === formik.values.departmentId,
                        ) || null
                      }
                      onChange={(_, v) =>
                        formik.setFieldValue("departmentId", v ? v.id : "")
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Department"
                          error={
                            formik.touched.departmentId &&
                            Boolean(formik.errors.departmentId)
                          }
                          sx={fieldStyle}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Autocomplete
                      options={designations?.data || []}
                      getOptionLabel={(opt) => opt.name || ""}
                      value={
                        designations?.data?.find(
                          (d) => d.id === formik.values.designationId,
                        ) || null
                      }
                      onChange={(_, v) =>
                        formik.setFieldValue("designationId", v ? v.id : "")
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Designation"
                          error={
                            formik.touched.designationId &&
                            Boolean(formik.errors.designationId)
                          }
                          sx={fieldStyle}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Autocomplete
                      options={staffTypes?.data || []}
                      getOptionLabel={(opt) => opt.name || ""}
                      value={
                        staffTypes?.data?.find(
                          (d) => d.id === formik.values.staffTypeId,
                        ) || null
                      }
                      onChange={(_, v) =>
                        formik.setFieldValue("staffTypeId", v ? v.id : "")
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Employment Category"
                          error={
                            formik.touched.staffTypeId &&
                            Boolean(formik.errors.staffTypeId)
                          }
                          sx={fieldStyle}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Employee Code"
                      name="empCode"
                      value={formik.values.empCode}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Examination Code"
                      name="examCode"
                      value={formik.values.examCode}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Autocomplete
                      options={faculties?.data || []}
                      getOptionLabel={(opt) => opt.fullName || ""}
                      value={
                        faculties?.data?.find(
                          (f) => f.id === formik.values.reportingManagerId,
                        ) || null
                      }
                      onChange={(_, v) =>
                        formik.setFieldValue(
                          "reportingManagerId",
                          v ? v.id : "",
                        )
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Direct Supervisor"
                          sx={fieldStyle}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            <Card>
              <CardHeader
                title="Registry & Compliance"
                avatar={<Assignment sx={{ color: "#0071E3" }} />}
              />
              <CardBody>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Date of Commencement"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      name="joiningDate"
                      value={formik.values.joiningDate}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Academic Publications"
                      type="number"
                      name="totalPublications"
                      value={formik.values.totalPublications}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Council Entity Name"
                      name="nameofCouncil"
                      value={formik.values.nameofCouncil}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Council Count"
                      type="number"
                      name="numberofCouncil"
                      value={formik.values.numberofCouncil}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Card sx={{ mb: 4 }}>
              <CardHeader
                title="Archives & Media"
                avatar={<CloudUpload sx={{ color: "#0071E3" }} />}
              />
              <CardBody>
                <Stack spacing={3}>
                  <Box sx={{ textAlign: "center" }}>
                    <MuiAvatar
                      src={
                        profilePreview?.type === "image"
                          ? profilePreview.url
                          : ""
                      }
                      sx={{
                        width: 120,
                        height: 120,
                        mx: "auto",
                        mb: 2,
                        border: "4px solid #F5F5F7",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                      }}
                    >
                      {!profilePreview && (
                        <Person sx={{ fontSize: 60, color: "#8E8E93" }} />
                      )}
                    </MuiAvatar>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      sx={{
                        borderRadius: "12px",
                        textTransform: "none",
                        fontWeight: 600,
                        py: 1,
                      }}
                    >
                      {profilePreview
                        ? "Change Media"
                        : "Upload Identity Photo"}
                      <input
                        type="file"
                        hidden
                        accept="image/*,application/pdf"
                        onChange={(e) =>
                          handleFileChange(e, "profileimage", setProfilePreview)
                        }
                      />
                    </Button>
                  </Box>

                  <Divider />

                  <Stack spacing={2}>
                    <Button
                      fullWidth
                      variant="text"
                      component="label"
                      startIcon={
                        <Badge
                          sx={{ color: adharPreview ? "#0071E3" : "#8E8E93" }}
                        />
                      }
                      sx={{
                        borderRadius: "12px",
                        py: 1.5,
                        textTransform: "none",
                        justifyContent: "flex-start",
                        bgcolor: adharPreview
                          ? "rgba(0,113,227,0.05)"
                          : "transparent",
                      }}
                    >
                      <Box sx={{ textAlign: "left", flex: 1 }}>
                        <Typography
                          sx={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "#1D1D1F",
                          }}
                        >
                          Aadhar Identity Proof
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#8E8E93" }}>
                          {adharPreview
                            ? "Document Archived"
                            : "Action Required"}
                        </Typography>
                      </Box>
                      <input
                        type="file"
                        hidden
                        accept="image/*,application/pdf"
                        onChange={(e) =>
                          handleFileChange(e, "adharcard", setAdharPreview)
                        }
                      />
                    </Button>

                    <Button
                      fullWidth
                      variant="text"
                      component="label"
                      startIcon={
                        <Badge
                          sx={{ color: panPreview ? "#0071E3" : "#8E8E93" }}
                        />
                      }
                      sx={{
                        borderRadius: "12px",
                        py: 1.5,
                        textTransform: "none",
                        justifyContent: "flex-start",
                        bgcolor: panPreview
                          ? "rgba(0,113,227,0.05)"
                          : "transparent",
                      }}
                    >
                      <Box sx={{ textAlign: "left", flex: 1 }}>
                        <Typography
                          sx={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "#1D1D1F",
                          }}
                        >
                          National Tax ID (PAN)
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#8E8E93" }}>
                          {panPreview ? "Document Archived" : "Action Required"}
                        </Typography>
                      </Box>
                      <input
                        type="file"
                        hidden
                        accept="image/*,application/pdf"
                        onChange={(e) =>
                          handleFileChange(e, "pancard", setPanPreview)
                        }
                      />
                    </Button>
                  </Stack>
                </Stack>
              </CardBody>
            </Card>

            <Card sx={{ mb: 4 }}>
              <CardHeader
                title="Operational Hours"
                avatar={<Timer sx={{ color: "#0071E3" }} />}
              />
              <CardBody>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Autocomplete
                      options={shifts?.data || []}
                      getOptionLabel={(opt) => opt.shiftName || ""}
                      value={
                        shifts?.data?.find(
                          (d) => d.id === formik.values.shiftId,
                        ) || null
                      }
                      onChange={(_, v) =>
                        formik.setFieldValue("shiftId", v ? v.id : "")
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Standard Work Shift"
                          sx={fieldStyle}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Shift Start"
                      type="time"
                      InputLabelProps={{ shrink: true }}
                      name="punchintime"
                      value={formik.values.punchintime}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Shift End"
                      type="time"
                      InputLabelProps={{ shrink: true }}
                      name="punchouttime"
                      value={formik.values.punchouttime}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Grace Allowance (Minutes)"
                      name="gracetime"
                      type="number"
                      value={formik.values.gracetime}
                      onChange={formik.handleChange}
                      sx={fieldStyle}
                    />
                  </Grid>
                </Grid>
              </CardBody>
            </Card>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              startIcon={<Save />}
              sx={{
                borderRadius: "16px",
                py: 2,
                fontSize: "1rem",
                fontWeight: 700,
                textTransform: "none",
                bgcolor: "#0071E3",
                boxShadow: "0 8px 32px rgba(0, 113, 227, 0.3)",
                "&:hover": {
                  bgcolor: "#0077ED",
                  boxShadow: "0 12px 48px rgba(0, 113, 227, 0.4)",
                },
              }}
            >
              {state?.id ? "Update User" : "Register User"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </PageShell>
  );
}
