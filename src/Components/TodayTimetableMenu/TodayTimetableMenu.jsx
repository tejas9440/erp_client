// import React, { useState } from "react";
// import {
//     IconButton,
//     Menu,
//     MenuItem,
//     Typography,
//     ListItemText,
//     Divider,
//     Badge,
//     Box,
//     Button,
// } from "@mui/material";
// import EventIcon from "@mui/icons-material/Event";

// const TodayTimetableMenu = ({ timetables = [], onViewAll }) => {
//     const [anchorEl, setAnchorEl] = useState(null);

//     const handleOpen = (event) => setAnchorEl(event.currentTarget);
//     const handleClose = () => setAnchorEl(null);

//     return (
//         <>
//             {/* Icon with Badge */}
//             <IconButton color="inherit" onClick={handleOpen}>
//                 <Badge
//                     badgeContent={timetables.length}
//                     color={timetables.length > 0 ? "error" : "default"}
//                     overlap="circular"
//                     showZero
//                 >
//                     <EventIcon />
//                 </Badge>
//             </IconButton>

//             {/* Menu */}
//             <Menu
//                 anchorEl={anchorEl}
//                 open={Boolean(anchorEl)}
//                 onClose={handleClose}
//                 PaperProps={{
//                     sx: {
//                         width: 360,
//                         maxHeight: 420,
//                         borderRadius: 2,
//                         overflow: "auto",
//                     },
//                 }}
//             >
//                 <Typography variant="h6" sx={{ px: 2, py: 1.5, fontWeight: "bold" }}>
//                     Today’s Timetable
//                 </Typography>
//                 <Divider />

//                 {timetables.length > 0 ? (
//                     timetables.map((t, index) => (
//                         <Box key={t.id}>
//                             <MenuItem
//                                 onClick={handleClose}
//                                 sx={{ alignItems: "flex-start", py: 1.2 }}
//                             >
//                                 <ListItemText
//                                     primary={
//                                         <Typography variant="subtitle1" fontWeight="bold">
//                                             {t.subject}
//                                         </Typography>
//                                     }
//                                     secondary={
//                                         <>
//                                             <Typography variant="body2" color="text.secondary">
//                                                 {t.className}
//                                             </Typography>
//                                             <Typography variant="caption" color="primary">
//                                                 {t.startTime} – {t.endTime}
//                                             </Typography>
//                                         </>
//                                     }
//                                 />
//                             </MenuItem>
//                             {index < timetables.length - 1 && <Divider />}
//                         </Box>
//                     ))
//                 ) : (
//                     <MenuItem disabled sx={{ py: 2 }}>
//                         <ListItemText
//                             primary={
//                                 <Typography
//                                     variant="body1"
//                                     color="text.secondary"
//                                     textAlign="center"
//                                 >
//                                     🎉 No classes today
//                                 </Typography>
//                             }
//                         />
//                     </MenuItem>
//                 )}

//                 {/* View All Button */}
//                 {timetables.length > 0 && onViewAll && (
//                     <>
//                         <Divider />
//                         <Box sx={{ p: 1, textAlign: "center" }}>
//                             <Button
//                                 size="small"
//                                 variant="outlined"
//                                 onClick={() => {
//                                     handleClose();
//                                     onViewAll();
//                                 }}
//                             >
//                                 View Full Timetable
//                             </Button>
//                         </Box>
//                     </>
//                 )}
//             </Menu>
//         </>
//     );
// };

// export default TodayTimetableMenu;


import React, { useState } from "react";
import {
    IconButton,
    Menu,
    MenuItem,
    Typography,
    Divider,
    Badge,
    Box,
    Button,
    Chip,
    Stack,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";

const TodayTimetableMenu = ({ timetables = [], onViewAll }) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    // Subject → Color map for clarity
    const subjectColors = {
        Math: "primary",
        Science: "success",
        English: "secondary",
        History: "warning",
        default: "info",
    };

    return (
        <>
            {/* Icon with Badge */}
            <IconButton color="inherit" onClick={handleOpen}>
                <Badge
                    badgeContent={timetables.length}
                    color={timetables.length > 0 ? "error" : "default"}
                    overlap="circular"
                    sx={{
                        "& .MuiBadge-badge": {
                            fontSize: "0.7rem",
                            height: 18,
                            minWidth: 18,
                        },
                    }}
                >
                    <EventIcon />
                </Badge>
            </IconButton>

            {/* Dropdown Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        width: 340,
                        maxHeight: 400,
                        borderRadius: 2,
                        overflow: "auto",
                    },
                }}
            >
                <Typography
                    variant="subtitle1"
                    sx={{ px: 2, py: 1, fontWeight: "bold", color: "primary.main" }}
                >
                    Today’s Timetable
                </Typography>
                <Divider />

                {timetables.length > 0 ? (
                    timetables.map((t, index) => {
                        const color = subjectColors[t.subject] || subjectColors.default;
                        return (
                            <Box key={t.id}>
                                <MenuItem
                                    onClick={handleClose}
                                    sx={{
                                        alignItems: "flex-start",
                                        py: 1.2,
                                        px: 2,
                                        display: "block",
                                        "&:hover": { bgcolor: "action.hover" },
                                    }}
                                >
                                    {/* Subject + Class */}
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                        mb={0.5}
                                    >
                                        <Chip
                                            label={t.subject}
                                            color={color}
                                            size="small"
                                            sx={{ fontWeight: "bold" }}
                                        />
                                        <Typography variant="body2" fontWeight="medium" noWrap>
                                            {t.className}
                                        </Typography>
                                    </Stack>

                                    {/* Teacher */}
                                    {t.teacher && (
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                            mb={0.3}
                                        >
                                            Teacher: {t.teacher}
                                        </Typography>
                                    )}

                                    {/* Timings */}
                                    <Typography
                                        variant="caption"
                                        color="primary"
                                        fontWeight="bold"
                                    >
                                        {t.startTime} – {t.endTime}
                                    </Typography>
                                </MenuItem>

                                {index < timetables.length - 1 && <Divider />}
                            </Box>
                        );
                    })
                ) : (
                    <MenuItem disabled sx={{ py: 2 }}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            textAlign="center"
                            width="100%"
                        >
                            🎉 No classes today
                        </Typography>
                    </MenuItem>
                )}

                {/* Footer Button */}
                {timetables.length > 0 && onViewAll && (
                    <>
                        <Divider />
                        <Box sx={{ p: 1, textAlign: "center" }}>
                            <Button
                                size="small"
                                variant="contained"
                                onClick={() => {
                                    handleClose();
                                    onViewAll();
                                }}
                                sx={{
                                    textTransform: "none",
                                    borderRadius: 1.5,
                                    px: 2,
                                    py: 0.5,
                                    fontSize: "0.75rem",
                                }}
                            >
                                View Full Timetable
                            </Button>
                        </Box>
                    </>
                )}
            </Menu>
        </>
    );
};

export default TodayTimetableMenu;
