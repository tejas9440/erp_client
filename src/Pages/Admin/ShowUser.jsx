import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getfacultiesAction } from "../../Redux/Action/supportDataAction";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Tooltip,
  InputBase,
  Avatar,
  Stack,
  Chip,
} from "@mui/material";
import {
  Edit,
  Search,
  LocationOn,
  Description,
  Payments,
  PersonAdd,
  Group,
  Mail,
  Fingerprint,
} from "@mui/icons-material";
import { clearUser } from "../../Redux/Slice/userSlice";
import {
  PageShell,
  PageHeader,
  Card,
  TableToolbar,
  EmptyState,
} from "../../Components/UI";

const actionButtons = [
  {
    title: "Edit Profile",
    icon: <Edit sx={{ fontSize: 18 }} />,
    color: "#0071E3",
    hoverBg: "#F5F5F7",
    nav: "/createuser",
  },
  {
    title: "Residential Details",
    icon: <LocationOn sx={{ fontSize: 18 }} />,
    color: "#0071E3",
    hoverBg: "#F5F5F7",
    nav: "/address",
  },
  {
    title: "Compensation",
    icon: <Payments sx={{ fontSize: 18 }} />,
    color: "#0071E3",
    hoverBg: "#F5F5F7",
    nav: "/salary",
  },
  {
    title: "Documentation",
    icon: <Description sx={{ fontSize: 18 }} />,
    color: "#0071E3",
    hoverBg: "#F5F5F7",
    nav: "/documents",
  },
];

const ShowUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const faculties = useSelector(
    (state) => state.supportData?.faculties?.data || [],
  );
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getfacultiesAction());
  }, [dispatch]);

  const filteredFaculties = faculties.filter(
    (f) =>
      f.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <PageShell>
      <PageHeader
        title="Organization Directory"
        subtitle={`Empower your team with managed access to ${filteredFaculties.length} staff member accounts.`}
        actions={
          <Button
            id="users-add-btn"
            variant="contained"
            startIcon={<PersonAdd />}
            onClick={() => {
              dispatch(clearUser());
              navigate("/createuser");
            }}
            sx={{ 
              bgcolor: "#0071E3", 
              borderRadius: '12px',
              textTransform: 'none',
              px: 3,
              py: 1,
              fontWeight: 600,
              "&:hover": { bgcolor: "#0077ED" } 
            }}
          >
            Add New Member
          </Button>
        }
      />

      <Card noPad sx={{ border: '1px solid #E5E5E5', borderRadius: '16px', overflow: 'hidden' }}>
        <TableToolbar sx={{ px: 3, py: 2.5, borderBottom: '1px solid #F5F5F7' }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              bgcolor: "#F5F5F7",
              borderRadius: "12px",
              px: 2,
              py: 1,
              width: { xs: '100%', md: 400 },
              transition: 'all 0.2s ease',
              border: "1px solid transparent",
              "&:focus-within": {
                bgcolor: "#FFFFFF",
                borderColor: "#0071E3",
                boxShadow: "0 0 0 4px rgba(0,113,227,0.1)",
              },
            }}
          >
            <Search sx={{ fontSize: 20, color: "#8E8E93" }} />
            <InputBase
              placeholder="Search by name, email or designation…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                fontSize: "0.95rem",
                flex: 1,
                "& input::placeholder": { color: "#8E8E93", opacity: 1 },
              }}
            />
          </Box>
          
          {searchTerm && (
            <Button
              size="small"
              onClick={() => setSearchTerm("")}
              sx={{ color: '#0071E3', fontWeight: 600, textTransform: 'none' }}
            >
              Reset Search
            </Button>
          )}
        </TableToolbar>

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#FBFBFC' }}>
              <TableRow>
                <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Member Identity
                </TableCell>
                <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Contact Information
                </TableCell>
                <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Employee ID
                </TableCell>
                <TableCell align="right" sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', pr: 4 }}>
                  Profile Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredFaculties.length > 0 ? (
                filteredFaculties.map((faculty) => (
                  <TableRow 
                    key={faculty.id}
                    sx={{ 
                      transition: 'background-color 0.2s ease',
                      '&:hover': { bgcolor: '#FBFBFC' }
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 38,
                            height: 38,
                            bgcolor: "#0071E3",
                            fontSize: "0.9rem",
                            fontWeight: 700,
                            boxShadow: '0 2px 4px rgba(0,113,227,0.15)'
                          }}
                        >
                          {faculty.fullName?.[0]?.toUpperCase() || "U"}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontSize: "0.95rem", fontWeight: 600, color: "#1D1D1F" }}>
                            {faculty.fullName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#8E8E93", fontWeight: 500 }}>
                            {faculty.role || "Permanent Faculty"}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack spacing={0.5}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Mail sx={{ fontSize: 14, color: '#8E8E93' }} />
                          <Typography sx={{ fontSize: "0.875rem", color: "#424245" }}>
                            {faculty.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        icon={<Fingerprint sx={{ fontSize: '14px !important' }} />}
                        label={faculty.employeeId || `EMP-${faculty.id?.slice(0, 4)}`}
                        size="small"
                        sx={{ 
                          bgcolor: '#F5F5F7', 
                          color: '#1D1D1F', 
                          fontWeight: 600,
                          borderRadius: '8px',
                          border: '1px solid #E5E5E5'
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ pr: 3 }}>
                      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                        {actionButtons.map(({ title, icon, color, hoverBg, nav }) => (
                          <Tooltip key={title} title={title} arrow placement="top">
                            <IconButton
                              size="small"
                              onClick={() => navigate(nav, { state: { id: faculty.id } })}
                              sx={{
                                color,
                                width: 34,
                                height: 34,
                                borderRadius: '10px',
                                transition: 'all 0.2s ease',
                                "&:hover": { 
                                  bgcolor: hoverBg,
                                  transform: 'translateY(-1px)'
                                },
                              }}
                            >
                              {icon}
                            </IconButton>
                          </Tooltip>
                        ))}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} sx={{ border: "none", py: 8 }}>
                    <EmptyState
                      icon={<Group sx={{ fontSize: 48, color: '#E5E5E5' }} />}
                      title="No matching members found"
                      description={
                        searchTerm
                          ? `We couldn't find any results for "${searchTerm}".`
                          : "Your directory is currently empty. Start by adding a new team member."
                      }
                    />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </PageShell>
  );
};

export default ShowUser;
