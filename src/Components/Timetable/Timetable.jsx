import React, { useState, useEffect, useRef } from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	Typography,
	Box,
	CssBaseline,
	TextField,
	Button,
	Tooltip,
	Divider,
	Avatar,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import html2canvas from "html2canvas";
import logo from "../../assets/images/logo.png"; // Adjust the path as necessary


const formatTime = (time24hr) => {
	const [hours, minutes] = time24hr.split(":").map(Number);
	const date = new Date();
	date.setHours(hours);
	date.setMinutes(minutes);
	return date.toLocaleString("en-US", {
		hour: "numeric",
		minute: "2-digit",
		hour12: true,
	});
};


const processTimetableData = (entries = [], facultyMap = {}) => {
	console.log(entries)
	console.log(facultyMap, "mappp");

	if (!entries.length) {
		return {
			date: "",
			day: "",
			classNames: [],
			timeSlots: [],
			timetableGrid: {},
		};
	}

	const firstDate = new Date(entries[0].date);
	const formattedDate = firstDate.toLocaleDateString("en-GB");
	const dayOfWeek = firstDate.toLocaleDateString("en-US", {
		weekday: "long",
	}).toUpperCase();

	const classNames = Array.from(
		new Set(entries.map((e) => e.className))
	).sort();

	const timeSlots = Array.from(
		new Set(entries.map((e) => `${e.startTime}-${e.endTime}`))
	).sort((a, b) => a.localeCompare(b));

	const timetableGrid = {};
	timeSlots.forEach((slot) => {
		timetableGrid[slot] = {};
		classNames.forEach((cls) => {
			timetableGrid[slot][cls] = [];
		});
	});

	entries.forEach((entry) => {
		const slot = `${entry.startTime}-${entry.endTime}`;
		const cls = entry.className;

		let subject = entry.subject || "";
		const batchMatch = subject.match(/Batch\s+[A-Z]/i);
		const batch = batchMatch ? batchMatch[0].trim() : null;

		if (batch) {
			subject = subject.replace(`- ${batch}`, "").trim();
		}

		timetableGrid[slot][cls].push({
			subject,
			batch,
			faculty: entry.faculty?.fullName,

			id: entry.id,
			facultyId: entry.facultyId,
			createdById: entry.createdById,
			createdAt: entry.createdAt,
			updatedAt: entry.updatedAt,
			deletedAt: entry.deletedAt,
			fullEntry: entry, // optional full fallback
		});
	});

	const breakSlot = "12:00-13:00";
	if (!timeSlots.includes(breakSlot)) {
		let insertAt = timeSlots.findIndex((slot) => {
			const end = slot.split("-")[1];
			return end > "12:00";
		});
		if (insertAt === -1) insertAt = timeSlots.length;

		timeSlots.splice(insertAt, 0, breakSlot);
		timetableGrid[breakSlot] = {};
		classNames.forEach((cls) => {
			timetableGrid[breakSlot][cls] = [{ isBreak: true }];
		});
	}

	return {
		date: formattedDate,
		day: dayOfWeek,
		classNames,
		timeSlots,
		timetableGrid,
	};
};



// const processTimetableData = (entries = []) => {
// 	if (entries.length === 0) {
// 		return {
// 			date: "",
// 			day: "",
// 			classNames: [],
// 			timeSlots: [],
// 			timetableGrid: {},
// 		};
// 	}

// 	const firstDate = new Date(entries[0].date);
// 	const formattedDate = firstDate.toLocaleDateString("en-GB");
// 	const dayOfWeek = firstDate
// 		.toLocaleDateString("en-US", { weekday: "long" })
// 		.toUpperCase();

// 	const classNames = Array.from(
// 		new Set(entries.map((e) => e.className))
// 	).sort();
// 	const timeSlots = Array.from(
// 		new Set(entries.map((e) => `${e.startTime}-${e.endTime}`))
// 	).sort((a, b) => a.split("-")[0].localeCompare(b.split("-")[0]));

// 	const grid = {};
// 	timeSlots.forEach((slot) => {
// 		grid[slot] = {};
// 		classNames.forEach((cls) => {
// 			grid[slot][cls] = null;
// 		});
// 	});

// 	entries.forEach((e) => {
// 		const slot = `${e.startTime}-${e.endTime}`;
// 		grid[slot][e.className] = {
// 			subject: e?.subject,
// 			faculty: e?.faculty?.fullName,
// 		};
// 	});

// 	const breakKey = "12:00-13:00";
// 	if (!timeSlots.includes(breakKey)) {
// 		let index = timeSlots.findIndex((s) => s.split("-")[1] > "12:00");
// 		if (index === -1) index = timeSlots.length;
// 		timeSlots.splice(index, 0, breakKey);
// 		grid[breakKey] = { isBreak: true };
// 	}

// 	return {
// 		date: formattedDate,
// 		day: dayOfWeek,
// 		classNames,
// 		timeSlots,
// 		timetableGrid: grid,
// 	};
// };

const Timetable = ({ data = [], defaultDate, showHeaderAndFilter = false }) => {
  const [selectedDate, setSelectedDate] = useState(
    () => defaultDate || new Date().toISOString().split("T")[0]
  );
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [processedData, setProcessedData] = useState({
    date: "",
    day: "",
    classNames: [],
    timeSlots: [],
    timetableGrid: {},
  });
  const tableRef = useRef();

  useEffect(() => {
    const filtered = data?.filter((d) => {
      if (!d?.date) return false;
      const dateObj = new Date(d.date);
      if (isNaN(dateObj)) return false;
      return dateObj.toISOString().split("T")[0] === selectedDate;
    });
    setProcessedData(processTimetableData(filtered));
  }, [data, selectedDate]);

  const { date, day, classNames, timeSlots, timetableGrid } = processedData;

  const handleDownload = async () => {
    setIsGeneratingPDF(true);
    await new Promise((r) => setTimeout(r, 400));
    const input = tableRef.current;
    const canvas = await html2canvas(input, {
      scale: 3,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/jpeg", 0.9);
    const link = document.createElement("a");
    link.href = imgData;
    link.download = `Academic-Schedule-${selectedDate}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsGeneratingPDF(false);
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto" }}>
      {showHeaderAndFilter && !isGeneratingPDF && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 4,
            p: 2.5,
            bgcolor: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #E5E5E5",
            boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Typography sx={{ fontWeight: 700, color: "#1D1D1F", fontSize: "0.95rem" }}>
              Academic Operations
            </Typography>
            <TextField
              type="date"
              size="small"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              sx={{
                "& .MuiInputBase-root": {
                  borderRadius: "10px",
                  bgcolor: "#F5F5F7",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  "& fieldset": { border: "none" },
                  "&:hover": { bgcolor: "#E8E8ED" }
                },
              }}
            />
          </Box>
          <Button
            variant="contained"
            disableElevation
            startIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
            onClick={handleDownload}
            disabled={timeSlots.length === 0}
            sx={{
              borderRadius: "10px",
              px: 3,
              py: 1,
              bgcolor: "#0071E3",
              textTransform: "none",
              fontWeight: 700,
              fontSize: "0.875rem",
              "&:hover": { bgcolor: "#0077ED", boxShadow: "0 4px 12px rgba(0,113,227,0.2)" },
            }}
          >
            Export Schedule
          </Button>
        </Box>
      )}

      <Paper
        elevation={0}
        ref={tableRef}
        sx={{
          borderRadius: isGeneratingPDF ? "0" : "20px",
          border: isGeneratingPDF ? "none" : "1px solid #E5E5E5",
          overflow: "hidden",
          bgcolor: "#ffffff",
          boxShadow: isGeneratingPDF ? "none" : "0 10px 40px rgba(0,0,0,0.03)",
          minWidth: isGeneratingPDF ? "1200px" : "auto",
        }}
      >
        {/* PDF Header Section */}
        {showHeaderAndFilter && (
          <Box
            sx={{
              p: 4,
              borderBottom: "1px solid #F5F5F7",
              textAlign: "center",
              bgcolor: "#ffffff",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                mb: 3,
              }}
            >
              <Box
                component="img"
                src={logo}
                sx={{ height: 72, width: 72, objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.05))" }}
              />
              <Box sx={{ textAlign: "left" }}>
                <Typography
                  sx={{
                    fontSize: "1.35rem",
                    fontWeight: 800,
                    color: "#1D1D1F",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                  }}
                >
                  SHREE H.N. SHUKLA HOMOEOPATHIC
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    color: "#0071E3",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    mt: 0.5
                  }}
                >
                  MEDICAL COLLEGE & HOSPITAL
                </Typography>
                <Typography sx={{ fontSize: "0.75rem", color: "#86868B", fontWeight: 500, mt: 0.2 }}>
                  Institutional Excellence in Healthcare Education
                </Typography>
              </Box>
            </Box>
            
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 5,
                p: 2,
                borderRadius: "12px",
                bgcolor: "#F5F5F7",
                width: "fit-content",
                mx: "auto"
              }}
            >
              <Typography sx={{ fontWeight: 600, color: "#1D1D1F", fontSize: "0.875rem" }}>
                Date: <span style={{ color: "#0071E3", fontWeight: 700 }}>{date || selectedDate}</span>
              </Typography>
              <Divider orientation="vertical" flexItem sx={{ borderColor: "#E5E5E5", opacity: 0.6 }} />
              <Typography sx={{ fontWeight: 600, color: "#1D1D1F", fontSize: "0.875rem" }}>
                Academic Day: <span style={{ color: "#0071E3", fontWeight: 700 }}>{day || "-"}</span>
              </Typography>
            </Box>
          </Box>
        )}

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {timeSlots?.length > 0 && (
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      bgcolor: "#F5F5F7",
                      color: "#6E6E73",
                      textAlign: "center",
                      borderBottom: "1px solid #E5E5E5",
                      fontSize: "0.7rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      py: 2.5,
                      width: 140
                    }}
                  >
                    Temporal Slot
                  </TableCell>
                )}
                {classNames?.map((cls) => (
                  <TableCell
                    key={cls}
                    sx={{
                      fontWeight: 700,
                      bgcolor: "#F5F5F7",
                      color: "#1D1D1F",
                      textAlign: "center",
                      borderBottom: "1px solid #E5E5E5",
                      fontSize: "0.9rem",
                      py: 2.5,
                    }}
                  >
                    {cls}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {timeSlots.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={classNames?.length + 1} align="center" sx={{ py: 12 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                      <ScheduleOutlined sx={{ fontSize: 40, color: "#E5E5E5" }} />
                      <Typography sx={{ color: "#86868B", fontSize: "1rem", fontWeight: 500 }}>
                        No academic sessions configured for this date.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                timeSlots?.map((slot, index) => {
                  const [start, end] = slot.split("-");
                  const formatted = (
                    <Box sx={{ textAlign: "center" }}>
                      <Typography sx={{ fontWeight: 700, color: "#1D1D1F", fontSize: "0.95rem" }}>
                        {formatTime(start)}
                      </Typography>
                      <Typography sx={{ color: "#86868B", fontSize: "0.75rem", fontWeight: 500, mt: 0.2 }}>
                        to {formatTime(end)}
                      </Typography>
                    </Box>
                  );
                  const row = timetableGrid[slot];
                  const isBreakRow = classNames.every(
                    (cls) => row?.[cls]?.[0]?.isBreak === true
                  );

                  if (isBreakRow) {
                    return (
                      <TableRow key={slot} sx={{ bgcolor: "rgba(0,113,227,0.02)" }}>
                        <TableCell
                          colSpan={classNames.length + 1}
                          align="center"
                          sx={{
                            py: 2,
                            borderBottom: "1px solid #F5F5F7",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.8rem",
                              fontWeight: 800,
                              color: "#0071E3",
                              letterSpacing: "0.15em",
                              textTransform: "uppercase",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 1.5
                            }}
                          >
                            <Box sx={{ width: 24, height: 1, bgcolor: "rgba(0,113,227,0.2)" }} />
                            INSTITUTIONAL RECESS • {formatTime(start)} - {formatTime(end)}
                            <Box sx={{ width: 24, height: 1, bgcolor: "rgba(0,113,227,0.2)" }} />
                          </Typography>
                        </TableCell>
                      </TableRow>
                    );
                  }

                  return (
                    <TableRow 
                      key={slot}
                      sx={{ 
                        "&:hover": { bgcolor: "rgba(0,0,0,0.01)" },
                        transition: "background 0.2s ease"
                      }}
                    >
                      <TableCell sx={{ borderRight: "1px solid #F5F5F7", py: 4 }}>
                        {formatted}
                      </TableCell>
                      {classNames?.map((cls) => {
                        const entry = row?.[cls];
                        return (
                          <TableCell
                            key={`${slot}-${cls}`}
                            sx={{
                              p: 2.5,
                              textAlign: "center",
                              borderRight: "1px solid #F5F5F7",
                              "&:last-child": { borderRight: "none" },
                            }}
                          >
                            {Array.isArray(entry) && entry.length > 0 ? (
                              entry.map((lecture, i) => (
                                <Box key={i} sx={{ mb: i < entry.length - 1 ? 2.5 : 0 }}>
                                  <Typography
                                    sx={{
                                      fontWeight: 700,
                                      color: "#1D1D1F",
                                      fontSize: "1rem",
                                      letterSpacing: "-0.01em",
                                      mb: 0.75,
                                    }}
                                  >
                                    {lecture.subject}
                                    {lecture.batch ? <span style={{ color: "#0071E3", marginLeft: "4px", fontSize: "0.8rem" }}>[{lecture.batch}]</span> : ""}
                                  </Typography>
                                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.25 }}>
                                    <Avatar
                                      sx={{
                                        width: 22,
                                        height: 22,
                                        fontSize: "0.65rem",
                                        fontWeight: 800,
                                        bgcolor: "#FFFFFF",
                                        color: "#0071E3",
                                        border: "1px solid rgba(0,113,227,0.2)",
                                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                                      }}
                                    >
                                      {lecture.faculty ? lecture.faculty[0] : "F"}
                                    </Avatar>
                                    <Typography
                                      sx={{
                                        fontSize: "0.8rem",
                                        color: "#6E6E73",
                                        fontWeight: 600,
                                      }}
                                    >
                                      Dr. {lecture.faculty}
                                    </Typography>
                                  </Box>
                                  {lecture.fullEntry?.description && (
                                    <Typography sx={{ fontSize: "0.7rem", color: "#86868B", mt: 1, fontStyle: "italic", maxWidth: 160, mx: "auto" }}>
                                      {lecture.fullEntry.description}
                                    </Typography>
                                  )}
                                </Box>
                              ))
                            ) : (
                              <Typography sx={{ color: "#F5F5F7", fontWeight: 800 }}>—</Typography>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};


export default Timetable;
