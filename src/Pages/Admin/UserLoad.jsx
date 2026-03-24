import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getfacultiesAction } from "../../Redux/Action/supportDataAction";
import { getusersloadAction } from "../../Redux/Action/userActions";
import {
    Box,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Stack,
    Chip,
    Avatar,
} from "@mui/material";
import { 
    CalendarMonth, 
    Person, 
    AccessTime, 
    Class, 
    Subject, 
    EventSeat,
    Info,
    Today
} from "@mui/icons-material";
import { PageShell, PageHeader, Card, TableToolbar, EmptyState } from "../../Components/UI";

const selectStyle = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: '#F5F5F7',
        transition: 'all 0.2s ease',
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

const UserLoad = () => {
    const dispatch = useDispatch();
    const faculties = useSelector((state) => state.supportData?.faculties?.data) || [];
    const [loadingTimetable, setLoadingTimetable] = useState(false);

    const now = new Date();
    const todayStr = now.toDateString();
    const [selectedFaculty, setSelectedFaculty] = useState("");
    const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
    const [selectedYear, setSelectedYear] = useState(now.getFullYear());
    const [timetable, setTimetable] = useState([]);

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const years = Array.from({ length: 9 }, (_, i) => now.getFullYear() - 4 + i);

    useEffect(() => {
        dispatch(getfacultiesAction());
    }, [dispatch]);

    useEffect(() => {
        if (faculties.length && !selectedFaculty) {
            setSelectedFaculty(faculties[0].id);
        }
    }, [faculties, selectedFaculty]);

    useEffect(() => {
        if (!selectedFaculty) return;
        setLoadingTimetable(true);
        dispatch(
            getusersloadAction({
                id: selectedFaculty,
                month: selectedMonth,
                year: selectedYear,
            })
        )
            .unwrap()
            .then((res) => setTimetable(res?.data?.timetable || []))
            .catch(() => setTimetable([]))
            .finally(() => setLoadingTimetable(false));
    }, [dispatch, selectedFaculty, selectedMonth, selectedYear]);

    const renderDropdown = (label, value, options, onChange, icon) => (
        <FormControl fullWidth sx={selectStyle}>
            <InputLabel>{label}</InputLabel>
            <Select 
                value={value} 
                label={label} 
                onChange={onChange}
                startAdornment={icon && <Box sx={{ mr: 1, display: 'flex', color: '#8E8E93' }}>{icon}</Box>}
            >
                {options?.map((opt, idx) =>
                    typeof opt === "object" ? (
                        <MenuItem key={opt.id} value={opt.id}>{opt.fullName}</MenuItem>
                    ) : (
                        <MenuItem key={idx} value={label === "Month" ? idx + 1 : opt}>{opt}</MenuItem>
                    )
                )}
            </Select>
        </FormControl>
    );

    return (
        <PageShell>
            <PageHeader
                title="Academic Load Analytics"
                subtitle="Analyze faculty scheduling, session distribution, and utilization metrics across the institution."
            />

            <Card sx={{ mb: 4, bgcolor: '#FFFFFF' }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={5}>
                        {renderDropdown(
                            "Associate Member",
                            selectedFaculty,
                            faculties,
                            (e) => setSelectedFaculty(e.target.value),
                            <Person sx={{ fontSize: 20 }} />
                        )}
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Stack direction="row" spacing={2}>
                            {renderDropdown(
                                "Month",
                                selectedMonth,
                                months,
                                (e) => setSelectedMonth(Number(e.target.value)),
                                <CalendarMonth sx={{ fontSize: 20 }} />
                            )}
                            {renderDropdown(
                                "Year",
                                selectedYear,
                                years,
                                (e) => setSelectedYear(Number(e.target.value)),
                                <Today sx={{ fontSize: 20 }} />
                            )}
                        </Stack>
                    </Grid>
                    <Grid item xs={12} md={3} sx={{ display: 'flex', alignItems: 'center', justifyContent: { md: 'flex-end' } }}>
                        <Box sx={{ p: 2, borderRadius: '16px', bgcolor: 'rgba(0,113,227,0.05)', border: '1px solid rgba(0,113,227,0.1)', display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ bgcolor: '#0071E3', width: 40, height: 40 }}>
                                <AccessTime />
                            </Avatar>
                            <Box>
                                <Typography variant="caption" sx={{ color: '#0071E3', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Monthly Load
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1D1D1F', lineHeight: 1 }}>
                                    {timetable.length} <Typography component="span" variant="body2" color="text.secondary">Sessions</Typography>
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Card>

            <Card noPad sx={{ border: '1px solid #E5E5E5', borderRadius: '20px', overflow: 'hidden' }}>
                <TableToolbar sx={{ px: 3, py: 2, borderBottom: '1px solid #F5F5F7' }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <EventSeat sx={{ color: '#0071E3', fontSize: 20 }} />
                        <Typography sx={{ fontWeight: 700, color: '#1D1D1F' }}>
                            Scheduled Assignments
                        </Typography>
                    </Stack>
                </TableToolbar>

                <TableContainer>
                    {loadingTimetable ? (
                        <Box sx={{ py: 12, textAlign: 'center' }}>
                            <CircularProgress thickness={5} size={48} sx={{ color: '#0071E3' }} />
                            <Typography sx={{ mt: 2, color: '#8E8E93', fontWeight: 500 }}>Decrypting schedule...</Typography>
                        </Box>
                    ) : timetable.length === 0 ? (
                        <Box sx={{ py: 8 }}>
                            <EmptyState
                                icon={<CalendarMonth sx={{ fontSize: 48, color: '#E5E5E5' }} />}
                                title="Schedule Restricted"
                                description="No academic sessions are registered for the selected parameters."
                            />
                        </Box>
                    ) : (
                        <Table>
                            <TableHead sx={{ bgcolor: '#FBFBFC' }}>
                                <TableRow>
                                    <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Academic Session</TableCell>
                                    <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Classification</TableCell>
                                    <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Discipline</TableCell>
                                    <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Duration</TableCell>
                                    <TableCell sx={{ color: '#8E8E93', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase' }}>Remarks</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {timetable.map((entry, index) => {
                                    const entryDate = new Date(entry.date).toDateString();
                                    const isToday = entryDate === todayStr;

                                    return (
                                        <TableRow
                                            key={entry.id}
                                            sx={{
                                                transition: 'all 0.2s',
                                                bgcolor: isToday ? 'rgba(0,113,227,0.03)' : 'transparent',
                                                '&:hover': { bgcolor: '#FBFBFC' },
                                            }}
                                        >
                                            <TableCell>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <Box sx={{ p: 1, borderRadius: '8px', bgcolor: isToday ? '#0071E3' : '#F5F5F7', color: isToday ? '#FFF' : '#1D1D1F' }}>
                                                        <Today sx={{ fontSize: 18 }} />
                                                    </Box>
                                                    <Box>
                                                        <Typography sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                                                            {new Date(entry.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long' })}
                                                        </Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    icon={<Class sx={{ fontSize: '14px !important' }} />}
                                                    label={entry.className} 
                                                    size="small" 
                                                    sx={{ borderRadius: '6px', fontWeight: 600, bgcolor: '#F5F5F7' }} 
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <Subject sx={{ fontSize: 16, color: '#8E8E93' }} />
                                                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 500 }}>{entry.subject}</Typography>
                                                </Stack>
                                            </TableCell>
                                            <TableCell>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <AccessTime sx={{ fontSize: 16, color: '#16A34A' }} />
                                                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1D1D1F' }}>
                                                        {entry.startTime} – {entry.endTime}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>
                                            <TableCell>
                                                <Tooltip title={entry.description || "N/A"} arrow>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, maxWidth: 150 }}>
                                                        <Info sx={{ fontSize: 16, color: '#8E8E93' }} />
                                                        <Typography variant="caption" sx={{ 
                                                            color: '#6E6E73', 
                                                            whiteSpace: 'nowrap', 
                                                            overflow: 'hidden', 
                                                            textOverflow: 'ellipsis' 
                                                        }}>
                                                            {entry.description || "System Log"}
                                                        </Typography>
                                                    </Box>
                                                </Tooltip>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </TableContainer>
            </Card>
        </PageShell>
    );
};

export default UserLoad;
