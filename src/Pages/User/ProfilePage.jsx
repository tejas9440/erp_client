import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Avatar,
  Stack,
  Divider,
  Button,
  IconButton,
  Chip,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useTheme,
  Tab,
  Tabs,
  Paper,
} from "@mui/material";
import {
  Edit,
  Mail,
  Phone,
  LocationOn,
  School,
  Work,
  Badge,
  CalendarMonth,
  Shield,
  Domain,
  AccountBox,
  ArrowForwardIos,
  AssignmentInd,
  MilitaryTech,
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { getProfile } from "../../Redux/Action/authActions";
import { PageShell, Card, PageHeader, StatusBadge } from "../../Components/UI";
import dayjs from "dayjs";

const ProfilePage = () => {
  const theme = useTheme();
  const { user, loading } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState(0);

  if (loading && !user) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: 2 }}>
        <CircularProgress size={32} sx={{ color: "#0071E3" }} />
        <Typography sx={{ color: "#86868B", fontWeight: 500 }}>Decrypting profile metadata...</Typography>
      </Box>
    );
  }

  if (!user) return null;

  const InfoRow = ({ icon, label, value, color = "#0071E3" }) => (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 2.5 }}>
      <Box sx={{ 
        width: 36, 
        height: 36, 
        borderRadius: "10px", 
        bgcolor: "rgba(0,113,227,0.05)", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        flexShrink: 0,
        mt: 0.25
      }}>
        {React.cloneElement(icon, { sx: { fontSize: 18, color } })}
      </Box>
      <Box>
        <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#86868B", textTransform: "uppercase", letterSpacing: "0.05em", mb: 0.5 }}>
          {label}
        </Typography>
        <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#1D1D1F" }}>
          {value || "—"}
        </Typography>
      </Box>
    </Box>
  );

  const SectionTitle = ({ children, icon }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        {icon && React.cloneElement(icon, { sx: { fontSize: 20, color: "#1D1D1F" } })}
        <Typography sx={{ fontSize: "1.125rem", fontWeight: 700, color: "#1D1D1F", letterSpacing: "-0.01em" }}>
            {children}
        </Typography>
    </Box>
  );

  return (
    <PageShell>
      <PageHeader 
        title="Account Profile" 
        subtitle="Manage your institutional identity and professional credentials."
        actions={
            <Button
                variant="outlined"
                startIcon={<Edit sx={{ fontSize: 18 }} />}
                sx={{ 
                    borderRadius: "10px", 
                    borderColor: "#E5E5E5", 
                    color: "#1D1D1F",
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    "&:hover": { bgcolor: "#F5F5F7", borderColor: "#D1D1D1" }
                }}
            >
                Edit Information
            </Button>
        }
      />

      <Grid container spacing={4}>
        {/* Left Column: Brief and Quick Actions */}
        <Grid item xs={12} lg={4}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {/* Identity Card */}
            <Card sx={{ p: 4, textAlign: "center", position: "relative", overflow: "hidden" }}>
              <Box sx={{ 
                position: "absolute", 
                top: 0, 
                left: 0, 
                right: 0, 
                height: "100px", 
                bgcolor: "rgba(0,113,227,0.05)",
                zIndex: 0
              }} />
              
              <Box sx={{ position: "relative", zIndex: 1 }}>
                <Avatar
                  src={user.profileimage}
                  sx={{ 
                    width: 120, 
                    height: 120, 
                    mx: "auto", 
                    mb: 3, 
                    border: "4px solid #ffffff",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    bgcolor: "#F5F5F7",
                    color: "#1D1D1F"
                  }}
                >
                  {user.fullName?.[0]}
                </Avatar>
                
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, letterSpacing: "-0.02em" }}>
                  {user.fullName}
                </Typography>
                <Typography sx={{ color: "#6E6E73", fontWeight: 500, mb: 2.5 }}>
                  {user.designation?.name || "Professional Staff"}
                </Typography>
                
                <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 4 }}>
                  <StatusBadge status="success" label={user.role?.toUpperCase()} />
                  <StatusBadge status="info" label={user.staffType?.name} />
                </Box>

                <Divider sx={{ my: 3, opacity: 0.5 }} />

                <Stack spacing={1}>
                  <InfoRow icon={<Mail />} label="Primary Email" value={user.email} />
                  <InfoRow icon={<Phone />} label="Mobile Number" value={user.mobileNumber} color="#34C759" />
                  <InfoRow icon={<LocationOn />} label="Work Base" value={user.department?.name} color="#AF52DE" />
                </Stack>
              </Box>
            </Card>

            {/* Employment Status */}
            <Card sx={{ p: 4 }}>
              <SectionTitle icon={<Badge />}>Professional ID</SectionTitle>
              <Stack direction="row" flexWrap="wrap" gap={3}>
                  <Box>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#86868B", mb: 0.5 }}>STAFF CODE</Typography>
                    <Typography sx={{ fontWeight: 700, color: "#1D1D1F" }}>{user.empCode || "N/A"}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#86868B", mb: 0.5 }}>EXAM CODE</Typography>
                    <Typography sx={{ fontWeight: 700, color: "#1D1D1F" }}>{user.examCode || "N/A"}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#86868B", mb: 0.5 }}>JOINING DATE</Typography>
                    <Typography sx={{ fontWeight: 700, color: "#1D1D1F" }}>{user.joiningDate ? dayjs(user.joiningDate).format("MMM D, YYYY") : "N/A"}</Typography>
                  </Box>
              </Stack>
            </Card>
          </Box>
        </Grid>

        {/* Right Column: Detailed Tabs */}
        <Grid item xs={12} lg={8}>
          <Box sx={{ mb: 3, bgcolor: "rgba(0,0,0,0.02)", p: 0.5, borderRadius: "12px", display: "inline-flex" }}>
            <Tabs 
              value={activeTab} 
              onChange={(_, v) => setActiveTab(v)}
              TabIndicatorProps={{ style: { display: "none" } }}
              sx={{
                minHeight: 0,
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  px: 3,
                  py: 1,
                  borderRadius: "10px",
                  minHeight: 0,
                  color: "#6E6E73",
                  transition: "all 0.2s ease",
                  "&.Mui-selected": {
                    bgcolor: "#ffffff",
                    color: "#0071E3",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  },
                }
              }}
            >
              <Tab label="Academic & Work" />
              <Tab label="Personal & Health" />
              <Tab label="Registration" />
            </Tabs>
          </Box>

          <Box sx={{ mt: 2 }}>
            {activeTab === 0 && (
              <Stack spacing={4}>
                {/* Qualifications */}
                <Card sx={{ p: 4 }}>
                  <SectionTitle icon={<School />}>Educational Qualifications</SectionTitle>
                  {user.qualifications?.length > 0 ? (
                    <Stack spacing={2}>
                        {user.qualifications.map((q, idx) => (
                          <Paper key={idx} elevation={0} sx={{ p: 3, bgcolor: "#F5F5F7", borderRadius: "16px" }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                                <Typography sx={{ fontWeight: 700, color: "#1D1D1F", fontSize: "1rem" }}>{q.degreeName}</Typography>
                                <Chip label={q.passingYear} size="small" sx={{ fontWeight: 700, bgcolor: "#ffffff" }} />
                            </Box>
                            <Typography sx={{ color: "#6E6E73", fontSize: "0.875rem", mb: 1.5 }}>{q.instituteName}</Typography>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#34C759" }} />
                                <Typography sx={{ fontSize: "0.8125rem", color: "#1D1D1F", fontWeight: 600 }}>Grade: {q.percentage}%</Typography>
                            </Box>
                          </Paper>
                        ))}
                    </Stack>
                  ) : (
                    <Typography sx={{ color: "#86868B", fontStyle: "italic" }}>No academic records on file.</Typography>
                  )}
                </Card>

                {/* Experience */}
                <Card sx={{ p: 4 }}>
                  <SectionTitle icon={<Work />}>Professional Experience</SectionTitle>
                  {user.experiences?.length > 0 ? (
                    <Box sx={{ position: "relative", "&::before": { content: '""', position: "absolute", left: "12px", top: "10px", bottom: "10px", width: "2px", bgcolor: "#F5F5F7" } }}>
                        {user.experiences.map((exp, idx) => (
                          <Box key={idx} sx={{ pl: 6, pb: 4, position: "relative" }}>
                             <Box sx={{ 
                                position: "absolute", 
                                left: 0, 
                                top: 4, 
                                width: 26, 
                                height: 26, 
                                borderRadius: "50%", 
                                border: "2px solid #ffffff",
                                bgcolor: "#0071E3",
                                zIndex: 1
                             }} />
                             <Typography sx={{ fontWeight: 700, color: "#1D1D1F", fontSize: "0.9375rem" }}>{exp.designation}</Typography>
                             <Typography sx={{ fontWeight: 600, color: "#0071E3", fontSize: "0.875rem" }}>{exp.organizationName}</Typography>
                             <Typography sx={{ color: "#86868B", fontSize: "0.8125rem", mt: 0.5 }}>
                                {dayjs(exp.startDate).format("MMM YYYY")} — {exp.endDate ? dayjs(exp.endDate).format("MMM YYYY") : "Present"}
                             </Typography>
                          </Box>
                        ))}
                    </Box>
                  ) : (
                    <Typography sx={{ color: "#86868B", fontStyle: "italic" }}>No professional history records.</Typography>
                  )}
                </Card>
              </Stack>
            )}

            {activeTab === 1 && (
              <Stack spacing={4}>
                <Card sx={{ p: 4 }}>
                  <SectionTitle icon={<AccountBox />}>Personal Details</SectionTitle>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                       <InfoRow label="Date of Birth" value={dayjs(user.dob).format("MMMM D, YYYY")} icon={<CalendarMonth />} color="#FF3B30" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                       <InfoRow label="Secondary Phone" value={user.secondaryMobile || "No backup number"} icon={<Phone />} color="#34C759" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                       <InfoRow label="Govt. Identity (Adhar)" value={user.adharNumber} icon={<Shield />} color="#5856D6" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                       <InfoRow label="Financial Identity (PAN)" value={user.panNumber} icon={<MilitaryTech />} color="#FF9500" />
                    </Grid>
                  </Grid>
                </Card>

                <Card sx={{ p: 4 }}>
                  <SectionTitle icon={<LocationOn />}>Residential Addresses</SectionTitle>
                  {user.addresses?.length > 0 ? (
                    <Stack spacing={2}>
                       {user.addresses.map((addr, idx) => (
                         <Paper key={idx} sx={{ p: 3, bgcolor: "#F5F5F7", borderRadius: "16px", border: "1px solid rgba(0,0,0,0.03)" }} elevation={0}>
                            <Typography sx={{ fontWeight: 600, color: "#1D1D1F", mb: 1 }}>{addr.isprimary ? "Principal Residence" : "Mailing Address"}</Typography>
                            <Typography sx={{ color: "#6E6E73", fontSize: "0.9375rem", lineHeight: 1.6 }}>
                              {addr.address}, {addr.taluka}, {addr.city}, {addr.state} — {addr.pincode}
                            </Typography>
                         </Paper>
                       ))}
                    </Stack>
                  ) : (
                    <Typography sx={{ color: "#86868B", fontStyle: "italic" }}>No addresses registered.</Typography>
                  )}
                </Card>
              </Stack>
            )}

            {activeTab === 2 && (
              <Stack spacing={4}>
                 <Card sx={{ p: 4 }}>
                  <SectionTitle icon={<AssignmentInd />}>State & Council Registration</SectionTitle>
                  <Grid container spacing={4}>
                    <Grid item xs={12} md={6}>
                        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: "#86868B", mb: 2, textTransform: "uppercase" }}>NCH Registration</Typography>
                        <Stack spacing={3}>
                            <Box>
                                <Typography sx={{ fontSize: "0.75rem", color: "#6E6E73" }}>License Number</Typography>
                                <Typography sx={{ fontWeight: 700 }}>{user.nchregistrationNumber || "—"}</Typography>
                            </Box>
                            <Box>
                                <Typography sx={{ fontSize: "0.75rem", color: "#6E6E73" }}>Validity</Typography>
                                <Typography sx={{ fontWeight: 700 }}>
                                    {user.nchregistrationDate ? dayjs(user.nchregistrationDate).format("DD/MM/YYYY") : "—"} to {user.nchregistrationendDate ? dayjs(user.nchregistrationendDate).format("DD/MM/YYYY") : "—"}
                                </Typography>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: "#86868B", mb: 2, textTransform: "uppercase" }}>Council Registration</Typography>
                        <Stack spacing={3}>
                            <Box>
                                <Typography sx={{ fontSize: "0.75rem", color: "#6E6E73" }}>Council Name</Typography>
                                <Typography sx={{ fontWeight: 700 }}>{user.nameofCouncil || "—"}</Typography>
                            </Box>
                            <Box>
                                <Typography sx={{ fontSize: "0.75rem", color: "#6E6E73" }}>License Count</Typography>
                                <Typography sx={{ fontWeight: 700 }}>{user.numberofCouncil || 0} active</Typography>
                            </Box>
                        </Stack>
                    </Grid>
                  </Grid>
                </Card>
              </Stack>
            )}
          </Box>
        </Grid>
      </Grid>
    </PageShell>
  );
};

export default ProfilePage;
