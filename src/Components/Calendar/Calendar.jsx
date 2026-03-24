// import React, { useEffect, useMemo } from "react";
// import { Calendar, momentLocalizer } from "react-big-calendar";
// import moment from "moment";
// import "react-big-calendar/lib/css/react-big-calendar.css";
// import { Box, Typography, Card, Divider } from "@mui/material";
// import { useDispatch, useSelector } from "react-redux";
// import { getbothAction } from "../../Redux/Action/projectActions";

// const localizer = momentLocalizer(moment);

// const MyCalendar = () => {
//   const dispatch = useDispatch();
//   const { alldata } = useSelector((state) => state.event);

//   useEffect(() => {
//     dispatch(getbothAction());
//   }, [dispatch]);

//   // ✅ Transform backend data into calendar events
//   const calendarEvents = useMemo(() => {
//     if (!alldata?.data) return [];
//     return alldata.data.map((e) => ({
//       id: e.id,
//       title: e.name,
//       start: new Date(e.startdate),
//       end: new Date(e.enddate),
//       description: e.description,
//       manager: e.projectmanager?.fullName || "N/A",
//       isEvent: e.isevent ?? false, // ✅ default false (project) if missing/null
//     }));
//   }, [alldata]);

//   // ✅ Custom styling for events
//   const eventStyleGetter = (event) => {
//     // Blue for Event, Red for Project (default if null/undefined/false)
//     const backgroundColor = event.isEvent === true ? "#1976d2" : "#313131ff";
//     const textColor = "#fff";

//     return {
//       style: {
//         backgroundColor,
//         color: textColor,
//         borderRadius: "8px",
//         padding: "4px 6px",
//         border: "none",
//         boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
//         fontWeight: "bold",
//         fontSize: "0.85rem",
//         cursor: "pointer",
//         transition: "all 0.2s ease-in-out",
//       },
//     };
//   };

//   return (
//     <Box
//       sx={{
//         p: 2,
//         bgcolor: "#f4f6f8",
//         borderRadius: "15px",
//         minHeight: "100vh",
//       }}
//     >
//       {/* Header */}
//       <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>
//         📅 Event & Project Planner
//       </Typography>

//       {/* Calendar */}
//       <Card sx={{ p: 2, boxShadow: 5, borderRadius: 3 }}>
//         <Divider sx={{ mb: 2 }} />
//         <Calendar
//           localizer={localizer}
//           events={calendarEvents}
//           startAccessor="start"
//           endAccessor="end"
//           style={{ height: "80vh" }}
//           popup
//           views={["month", "week", "day", "agenda"]}
//           defaultView="month"
//           eventPropGetter={eventStyleGetter} // ✅ Custom styles applied
//         />
//       </Card>
//     </Box>
//   );
// };

// export default MyCalendar;



import React, { useEffect, useMemo, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import {
    Box,
    Typography,
    Card,
    Divider,
    Drawer,
    IconButton,
    Chip,
    TextField,
    Button,
    Tooltip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EventIcon from "@mui/icons-material/Event";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PersonIcon from "@mui/icons-material/Person";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch, useSelector } from "react-redux";
import { getbothAction } from "../../Redux/Action/projectActions";
// import { useNavigate } from "react-router-dom";

const localizer = momentLocalizer(moment);

const MyCalendar = () => {
    const dispatch = useDispatch();
    const { alldata } = useSelector((state) => state.event);

    const [selectedEvent, setSelectedEvent] = useState(null);
    const [filter, setFilter] = useState("all"); // all | events | projects
    const [search, setSearch] = useState("");

    // const navigate = useNavigate()

    useEffect(() => {
        dispatch(getbothAction());
    }, [dispatch]);

    const calendarEvents = useMemo(() => {
        if (!alldata?.data) return [];
        return alldata.data
            .filter((e) => {
                if (filter === "events") return e.isevent === true;
                if (filter === "projects") return !e.isevent;
                return true;
            })
            .filter((e) =>
                e.name.toLowerCase().includes(search.trim().toLowerCase())
            )
            .map((e) => ({
                id: e.id,
                title: e.name,
                start: new Date(e.startdate),
                end: new Date(e.enddate),
                description: e.description,
                manager: e.projectmanager?.fullName || "N/A",
                isEvent: e.isevent ?? false, // default false = project
            }));
    }, [alldata, filter, search]);

    // ✅ Professional styling for events
    const eventStyleGetter = (event) => {
        let backgroundColor, borderColor;

        if (event.isEvent) {
            backgroundColor = "linear-gradient(135deg, #000000a8, #000000a8)"; // Crimson → Dark Purple
            borderColor = "#000000ff";
        } else {
            backgroundColor = "#134e8aff"; // Dark Teal → Blue-Gray
            borderColor = "#095db0ff";
        }


        return {
            style: {
                background: backgroundColor,
                color: "#fff",
                borderRadius: "8px",
                border: `1px solid ${borderColor}`,
                padding: "4px 6px",
                fontWeight: "bold",
                fontSize: "0.85rem",
                cursor: "pointer",
                boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
                transition: "all 0.2s ease-in-out",
            },
        };
    };

    return (
        <Box
            sx={{
                p: 2,
                bgcolor: "#f4f6f8",
                borderRadius: "15px",
                minHeight: "100vh",
            }}
        >
            {/* Header */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    bgcolor: "#f4f6f8",
                    pb: 1,
                }}
            >
                <Typography variant="h5" fontWeight="bold" color="primary">
                    Event & Project
                </Typography>

                {/* Search + Filters */}
                <Box display="flex" gap={1} alignItems="center" flexWrap="wrap">
                    <TextField
                        size="small"
                        placeholder="🔍 Search events/projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Chip
                        label="All"
                        color={filter === "all" ? "primary" : "default"}
                        onClick={() => setFilter("all")}
                    />
                    <Chip
                        label="Events"
                        color={filter === "events" ? "primary" : "default"}
                        onClick={() => setFilter("events")}
                    />
                    <Chip
                        label="Projects"
                        color={filter === "projects" ? "primary" : "default"}
                        onClick={() => setFilter("projects")}
                    />
                </Box>
            </Box>

            {/* Legend */}
            <Box display="flex" gap={2} mt={1} mb={1}>
                <Chip
                    label="Events"
                    size="small"
                    sx={{
                        background: "#000000a8", // exact gradient
                        color: "#fff",
                        fontWeight: "bold"
                    }}
                />

                <Chip
                    label="Projects"
                    size="small"
                    sx={{
                        background: "#134e8aff", // exact gradient
                        color: "#fff",
                        fontWeight: "bold"
                    }}
                />

            </Box>

            {/* Calendar */}
            <Card sx={{ p: 2, boxShadow: 5, borderRadius: 3, mt: 2 }}>
                <Divider sx={{ mb: 2 }} />
                <Calendar
                    localizer={localizer}
                    events={calendarEvents}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: "80vh" }}
                    popup
                    selectable
                    resizable
                    views={["month", "week", "day", "agenda"]}
                    defaultView="month"
                    eventPropGetter={eventStyleGetter}
                    onSelectEvent={(event) => setSelectedEvent(event)} // ✅ open sidebar
                    onDoubleClickEvent={(event) =>
                        alert(`Double clicked: ${event.title}`)
                    }
                // onSelectSlot={(slotInfo) => {
                //     console.log("Clicked empty box:", slotInfo);
                //     navigate("/addproject", {
                //         state: {
                //             slotInfo
                //         }
                //     })
                // }}
                />
            </Card>

            {/* Drawer for Event Details */}
            <Drawer
                anchor="right"
                open={!!selectedEvent}
                onClose={() => setSelectedEvent(null)}
                transitionDuration={400}
            >
                {selectedEvent && (
                    <Box
                        sx={{
                            width: 380,
                            p: 3,
                            bgcolor: "#fafafa",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {/* Header */}
                        <Box display="flex" justifyContent="space-between" mb={2}>
                            <Typography variant="h6" fontWeight="bold" color="primary">
                                {selectedEvent.title}
                            </Typography>
                            <IconButton onClick={() => setSelectedEvent(null)}>
                                <CloseIcon />
                            </IconButton>
                        </Box>

                        {/* Event Info */}
                        <Typography variant="body1" gutterBottom sx={{ mb: 1 }}>
                            {selectedEvent.description || "No description provided"}
                        </Typography>
                        <Divider sx={{ my: 1 }} />

                        <Typography variant="body2" display="flex" alignItems="center" gap={1}>
                            <EventIcon fontSize="small" />{" "}
                            {moment(selectedEvent.start).format("MMM DD, YYYY HH:mm")} -{" "}
                            {moment(selectedEvent.end).format("MMM DD, YYYY HH:mm")}
                        </Typography>
                        <Typography
                            variant="body2"
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mt={1}
                        >
                            <PersonIcon fontSize="small" /> {selectedEvent.manager}
                        </Typography>
                        <Typography
                            variant="body2"
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mt={1}
                        >
                            <AssignmentIcon fontSize="small" />{" "}
                            {selectedEvent.isEvent ? "Event (Blue)" : "Project (Green)"}
                        </Typography>

                        <Divider sx={{ my: 2 }} />


                    </Box>
                )}
            </Drawer>
        </Box>
    );
};

export default MyCalendar;
