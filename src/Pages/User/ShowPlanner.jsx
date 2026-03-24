// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     Box,
//     Card,
//     CardContent,
//     Typography,
//     CircularProgress,
//     Chip,
//     Stack,
//     CardActionArea,
//     Divider,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { getPlannerAction } from "../../Redux/Action/eventplannerAction";

// const ShowPlanner = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const { events, loading, error } = useSelector((state) => state.planner);

//     useEffect(() => {
//         dispatch(getPlannerAction());
//     }, [dispatch]);

//     if (loading) {
//         return (
//             <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
//                 <CircularProgress />
//             </Box>
//         );
//     }

//     if (error) {
//         return (
//             <Typography color="error" sx={{ mt: 4, textAlign: "center" }}>
//                 {error}
//             </Typography>
//         );
//     }

//     return (
//         <Box
//             sx={{
//                 p: 2,
//                 display: "grid",
//                 gap: 3,
//                 gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" },
//             }}
//         >
//             {events.data?.length === 0 ? (
//                 <Typography sx={{ textAlign: "center", mt: 4 }}>
//                     No events found.
//                 </Typography>
//             ) : (
//                 events?.data?.map((event) => (
//                     <Card
//                         key={event.id}
//                         sx={{
//                             transition: "0.3s",
//                             "&:hover": { transform: "scale(1.02)", boxShadow: 6 },
//                         }}
//                     >
//                         <CardActionArea
//                             onClick={() => navigate("/eventplanner/create", { state: { event } })}
//                         >
//                             <CardContent>
//                                 {/* Event header */}
//                                 <Typography variant="h6" fontWeight="bold" gutterBottom>
//                                     {event.eventName}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary" gutterBottom>
//                                     Date: {new Date(event.date).toLocaleDateString()}
//                                 </Typography>

//                                 <Divider sx={{ my: 1 }} />

//                                 {/* Sub-events */}
//                                 <Stack spacing={1}>
//                                     {event.subEvents.map((sub) => (
//                                         <Box
//                                             key={sub.id}
//                                             sx={{
//                                                 display: "flex",
//                                                 justifyContent: "space-between",
//                                                 alignItems: "center",
//                                                 backgroundColor: "#f5f5f5",
//                                                 px: 2,
//                                                 py: 1,
//                                                 borderRadius: 1,
//                                             }}
//                                         >
//                                             <Typography variant="body2" fontWeight={500}>
//                                                 {sub.description}
//                                             </Typography>
//                                             <Stack direction="row" spacing={1} alignItems="center">
//                                                 <Chip
//                                                     label={`${sub.startTime} - ${sub.endTime}`}
//                                                     size="small"
//                                                     color="primary"
//                                                 />
//                                                 {sub.remarks && (
//                                                     <Chip label={sub.remarks} size="small" color="secondary" />
//                                                 )}
//                                             </Stack>
//                                         </Box>
//                                     ))}
//                                 </Stack>
//                             </CardContent>
//                         </CardActionArea>
//                     </Card>
//                 ))
//             )}
//         </Box>
//     );
// };

// export default ShowPlanner;


import React, { useEffect, useState } from "react";
import {
    Box,
    IconButton,
    Typography,
    CircularProgress,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
} from "@mui/material";
import { Edit, Visibility, Add } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getPlannerAction } from "../../Redux/Action/eventplannerAction";
import DownloadPDFButton from "../../Components/downloadEventPDF/downloadEventPDF";
import {
  PageShell,
  PageHeader,
  Card,
  CardHeader,
  CardBody,
  EmptyState,
} from "../../Components/UI";

const ShowPlanner = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { events, loading } = useSelector((state) => state.planner);

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        dispatch(getPlannerAction());
    }, [dispatch]);

    const handleView = (event) => {
        setSelectedEvent(event);
        setOpenDialog(true);
    };

    const handleClose = () => {
        setOpenDialog(false);
        setSelectedEvent(null);
    };

    return (
        <PageShell>
            <PageHeader
                title="Event Planning"
                subtitle="Curate and manage detailed itineraries for upcoming clinical and academic events."
                actions={
                  <Button
                    id="add-planner-btn"
                    variant="contained"
                    disableElevation
                    startIcon={<Add sx={{ fontSize: 20 }} />}
                    onClick={() => navigate("/eventplanner/create")}
                    sx={{ 
                      bgcolor: "#0071E3", 
                      borderRadius: "10px",
                      px: 3,
                      "&:hover": { bgcolor: "#0077ED" } 
                    }}
                  >
                    Add Itinerary
                  </Button>
                }
            />

            {loading ? (
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 12, gap: 2 }}>
                    <CircularProgress size={32} sx={{ color: "#0071E3" }} />
                    <Typography sx={{ color: "#86868B", fontWeight: 500 }}>Synchronizing planner...</Typography>
                </Box>
            ) : Array.isArray(events?.data) && events?.data?.length > 0 ? (
                <Stack spacing={2}>
                    {events?.data?.map((event) => (
                        <Card key={event?.id} sx={{ p: 0, overflow: "hidden" }}>
                            <CardBody sx={{ p: 2, px: 3 }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    width="100%"
                                >
                                    <Box>
                                        <Typography sx={{ fontWeight: 700, fontSize: "1.0625rem", color: "#1D1D1F", mb: 0.5 }}>
                                            {event?.eventName}
                                        </Typography>
                                        <Typography sx={{ fontSize: "0.8125rem", color: "#86868B", fontWeight: 500 }}>
                                            {new Date(event.date).toLocaleDateString("en-US", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric"
                                            })}
                                        </Typography>
                                    </Box>

                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <DownloadPDFButton event={event} />
                                        <IconButton
                                            sx={{ color: "#0071E3", bgcolor: "rgba(0,113,227,0.05)", "&:hover": { bgcolor: "rgba(0,113,227,0.12)" } }}
                                            onClick={() => navigate("/eventplanner/create", { state: { event } })}
                                        >
                                            <Edit sx={{ fontSize: 20 }} />
                                        </IconButton>
                                        <IconButton 
                                            sx={{ color: "#1D1D1F", bgcolor: "#F5F5F7", "&:hover": { bgcolor: "#E5E5E5" } }} 
                                            onClick={() => handleView(event)}
                                        >
                                            <Visibility sx={{ fontSize: 20 }} />
                                        </IconButton>
                                    </Stack>
                                </Stack>
                            </CardBody>
                        </Card>
                    ))}
                </Stack>
            ) : (
                <Card sx={{ py: 8 }}>
                    <EmptyState
                        icon={<Visibility sx={{ fontSize: 32, color: "#86868B" }} />}
                        title="No itineraries found"
                        description="Start by creating a structured plan for your next academic session or clinical seminar."
                    />
                </Card>
            )}

            {/* Dialog for viewing full event details */}
            <Dialog 
                open={openDialog} 
                onClose={handleClose} 
                fullWidth 
                maxWidth="sm"
                BackdropProps={{
                  sx: { backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)" },
                }}
                PaperProps={{
                  sx: { borderRadius: "24px", p: 1 }
                }}
            >
                <DialogTitle sx={{ fontWeight: 700, fontSize: "1.25rem", px: 3, pt: 3 }}>
                    {selectedEvent?.eventName}
                </DialogTitle>
                <DialogContent sx={{ px: 3 }}>
                    <Typography sx={{ color: "#86868B", fontSize: "0.875rem", mb: 3 }}>
                      Scheduled for {selectedEvent && new Date(selectedEvent.date).toLocaleDateString("en-US", { dateStyle: "long" })}
                    </Typography>
                    
                    <Stack spacing={2}>
                        {selectedEvent?.subEvents?.map((sub) => (
                            <Box
                                key={sub.id}
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1.5,
                                    p: 2,
                                    borderRadius: "16px",
                                    bgcolor: "#F5F5F7",
                                    border: "1px solid rgba(0,0,0,0.02)"
                                }}
                            >
                                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <Typography sx={{ fontWeight: 600, color: "#1D1D1F", fontSize: "0.9375rem" }}>
                                        {sub.description}
                                    </Typography>
                                    <Box sx={{ 
                                        px: 1, 
                                        py: 0.5, 
                                        borderRadius: "6px", 
                                        bgcolor: "rgba(0,113,227,0.08)", 
                                        color: "#0071E3",
                                        fontSize: "0.75rem",
                                        fontWeight: 700 
                                    }}>
                                        {sub.startTime} – {sub.endTime}
                                    </Box>
                                </Box>
                                
                                {sub.remarks && (
                                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                                      <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: "#86868B" }} />
                                      <Typography sx={{ fontSize: "0.8125rem", color: "#6E6E73", fontStyle: "italic" }}>
                                          {sub.remarks}
                                      </Typography>
                                    </Box>
                                )}
                            </Box>
                        ))}
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button 
                        onClick={handleClose} 
                        variant="contained" 
                        disableElevation
                        sx={{ bgcolor: "#1D1D1F", color: "#FFFFFF", borderRadius: "10px", px: 4, textTransform: "none", fontWeight: 600 }}
                    >
                        Dismiss
                    </Button>
                </DialogActions>
            </Dialog>
        </PageShell>
    );
};


export default ShowPlanner;
