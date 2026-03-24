// import React from 'react';
// import {
//     Box,
//     Typography,
//     Paper,
//     Chip,
//     Avatar,
//     Divider,
//     Tooltip,
//     Button,
// } from '@mui/material';
// import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
// import PlayArrowIcon from '@mui/icons-material/PlayArrow';
// import PauseIcon from '@mui/icons-material/Pause';
// import AutorenewIcon from '@mui/icons-material/Autorenew';
// import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
// import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn'; // for REASSIGNED
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import { Scrollbars } from 'react-custom-scrollbars-2';

// const statusIconMap = {
//     ASSIGNED: <AssignmentIndIcon fontSize="small" />,
//     STARTED: <PlayArrowIcon fontSize="small" />,
//     HOLD: <PauseIcon fontSize="small" />,
//     RESUMED: <AutorenewIcon fontSize="small" />,
//     REASSIGNED: <AssignmentReturnIcon fontSize="small" />,
//     COMPLETED: <CheckCircleIcon fontSize="small" />,
// };

// const statusColorMap = {
//     OPEN: '#607D8B',
//     IN_PROGRESS: '#2196F3',
//     HOLD: '#FFC107',
//     REASSIGNED: '#4CAF50',
//     COMPLETED: '#7B1FA2',
//     OVERDUE: '#D32F2F',
//     ASSIGNED: '#607D8B',
//     STARTED: '#2196F3',
//     RESUMED: '#4CAF50',
// };


// const statusBgColorMap = {
//     OPEN: '#ECEFF1',
//     IN_PROGRESS: '#E3F2FD',
//     HOLD: '#FFFDE7',
//     REASSIGNED: '#E8F5E9',
//     COMPLETED: '#F3E5F5',
//     OVERDUE: '#FFEBEE',
//     ASSIGNED: '#ECEFF1',
//     STARTED: '#E3F2FD',
//     RESUMED: '#E8F5E9',
// };

// const formatTimestamp = (iso) =>
//     new Date(iso).toLocaleString('en-IN', {
//         dateStyle: 'medium',
//         timeStyle: 'short',
//     });

// const formatDuration = (seconds) => {
//     if (!seconds) return '';
//     const h = Math.floor(seconds / 3600);
//     const m = Math.floor((seconds % 3600) / 60);
//     const s = seconds % 60;
//     return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
// };

// const TaskHistoryTimeline = ({ assignments = [], setopen }) => {
//     return (
//         <Scrollbars
//             autoHeight
//             autoHeightMax={600}
//             style={{ borderRadius: 10 }}
//             renderThumbVertical={({ style, ...props }) => (
//                 <div
//                     {...props}
//                     style={{
//                         ...style,
//                         backgroundColor: '#bbb',
//                         borderRadius: 6,
//                     }}
//                 />
//             )}
//         >
//             <Box sx={{ p:2, backgroundColor: "#f6f6f6",width:"450px" }}>
//                 <Box sx={{ display: "flex", justifyContent: "end" }}>
//                     <Button variant='contained' onClick={() => {
//                         setopen(false)
//                     }}>Close</Button>
//                 </Box>
//                 {assignments.map((assignment, idx) => (
//                     <Box key={idx} sx={{ mb: 7 }}>
//                         <Typography variant="h6" fontWeight={700} color="primary.main">
//                             {assignment.assignedTo?.fullName}
//                         </Typography>

//                         <Typography variant="body2" color="text.secondary" mt={0.5}>
//                             Assigned By: <strong>{assignment.assignedBy?.fullName}</strong> ({assignment.assignedBy?.email})
//                         </Typography>

//                         <Typography variant="body2" color="text.secondary">
//                             Assigned At: {formatTimestamp(assignment.assignedAt)}
//                         </Typography>

//                         <Divider sx={{ my: 2 }} />

//                         <Box sx={{ pl: 3, borderLeft: '3px dashed #cfd8dc', position: 'relative' }}>
//                             {assignment.history?.map((item, i) => (
//                                 <Box key={i} sx={{ position: 'relative', mb: 5 }}>
//                                     <Tooltip title={item.actionType} arrow>
//                                         <Box
//                                             sx={{
//                                                 position: 'absolute',
//                                                 left: '-19px',
//                                                 top: 12,
//                                                 backgroundColor: statusColorMap[item.status] || '#ccc',
//                                                 borderRadius: '50%',
//                                                 width: 20,
//                                                 height: 20,
//                                                 display: 'flex',
//                                                 alignItems: 'center',
//                                                 justifyContent: 'center',
//                                                 color: '#fff',
//                                                 boxShadow: `0 0 6px ${statusColorMap[item.status] || '#aaa'}`,
//                                                 zIndex: 1,
//                                             }}
//                                         >
//                                             {statusIconMap[item.actionType] || <FiberManualRecordIcon fontSize="small" />}
//                                         </Box>
//                                     </Tooltip>

//                                     <Box ml={4}>
//                                         <Typography variant="caption" color="text.secondary">
//                                             {formatTimestamp(item.timestamp)}
//                                         </Typography>

//                                         <Paper
//                                             elevation={3}
//                                             sx={{
//                                                 p: 2,
//                                                 mt: 1,
//                                                 borderRadius: 3,
//                                                 background: statusBgColorMap[item.status] || '#f9f9f9',
//                                                 transition: '0.3s',
//                                                 borderLeft: `5px solid ${statusColorMap[item.status] || '#bbb'}`,
//                                                 '&:hover': {
//                                                     boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
//                                                     transform: 'translateY(-2px)',
//                                                 },
//                                             }}
//                                         >
//                                             <Box display="flex" alignItems="center" mb={1}>
//                                                 <Typography variant="subtitle1" fontWeight={600} mr={1}>
//                                                     {item.actionType}
//                                                 </Typography>
//                                                 <Chip
//                                                     label={item.status}
//                                                     size="small"
//                                                     sx={{
//                                                         backgroundColor: statusColorMap[item.status] || '#aaa',
//                                                         color: '#fff',
//                                                         fontWeight: 500,
//                                                     }}
//                                                 />
//                                             </Box>

//                                             <Typography variant="body2" mb={0.5}>
//                                                 From: <strong>{item.from}</strong>
//                                             </Typography>

//                                             {item.remarks && (
//                                                 <Typography variant="body2" mb={0.5}>
//                                                     Remarks: {item.remarks}
//                                                 </Typography>
//                                             )}

//                                             {item.duration && (
//                                                 <Typography variant="body2" mb={0.5}>
//                                                     Duration: <strong>{formatDuration(item.duration)}</strong>
//                                                 </Typography>
//                                             )}

//                                             <Box display="flex" alignItems="center" mt={1}>
//                                                 <Avatar
//                                                     sx={{
//                                                         width: 26,
//                                                         height: 26,
//                                                         mr: 1,
//                                                         bgcolor: '#1976d2',
//                                                         fontSize: 13,
//                                                     }}
//                                                 >
//                                                     {item.by?.fullName?.[0] || '?'}
//                                                 </Avatar>
//                                                 <Typography variant="caption">
//                                                     {item.by?.fullName} ({item.by?.email})
//                                                 </Typography>
//                                             </Box>
//                                         </Paper>
//                                     </Box>
//                                 </Box>
//                             ))}
//                         </Box>
//                     </Box>
//                 ))}
//             </Box>
//         </Scrollbars>
//     );
// };

// export default TaskHistoryTimeline;


import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Avatar,
  Divider,
  Tooltip,
  Button,
} from '@mui/material';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Scrollbars } from 'react-custom-scrollbars-2';

const statusIconMap = {
  ASSIGNED: <AssignmentIndIcon fontSize="small" />,
  STARTED: <PlayArrowIcon fontSize="small" />,
  HOLD: <PauseIcon fontSize="small" />,
  RESUMED: <AutorenewIcon fontSize="small" />,
  REASSIGNED: <AssignmentReturnIcon fontSize="small" />,
  COMPLETED: <CheckCircleIcon fontSize="small" />,
};

const statusColorMap = {
  OPEN: '#607D8B',
  IN_PROGRESS: '#2196F3',
  HOLD: '#FFC107',
  REASSIGNED: '#4CAF50',
  COMPLETED: '#7B1FA2',
  OVERDUE: '#D32F2F',
  ASSIGNED: '#607D8B',
  STARTED: '#2196F3',
  RESUMED: '#4CAF50',
};

const statusBgColorMap = {
  OPEN: '#ECEFF1',
  IN_PROGRESS: '#E3F2FD',
  HOLD: '#FFFDE7',
  REASSIGNED: '#E8F5E9',
  COMPLETED: '#F3E5F5',
  OVERDUE: '#FFEBEE',
  ASSIGNED: '#ECEFF1',
  STARTED: '#E3F2FD',
  RESUMED: '#E8F5E9',
};

const formatTimestamp = (iso) =>
  new Date(iso).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

const formatDuration = (seconds) => {
  if (!seconds) return '';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
};

const TaskHistoryTimeline = ({ assignments = [], setopen }) => {
  return (
    <Scrollbars
      autoHeight
      autoHeightMax={600}
      style={{ borderRadius: 10 }}
      renderThumbVertical={({ style, ...props }) => (
        <div
          {...props}
          style={{
            ...style,
            backgroundColor: '#bbb',
            borderRadius: 6,
          }}
        />
      )}
    >
      <Box sx={{ p: 3, backgroundColor: '#f6f6f6', width: '500px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              console.log("clickk");
              setopen(false)
            }}
          >
            Close
          </Button>
        </Box>

        {assignments.map((assignment, idx) => (
          <Box key={idx} sx={{ mb: 6 }}>
            <Typography variant="h6" fontWeight={700} color="primary.main">
              {assignment.assignedTo?.fullName}
            </Typography>

            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Assigned By:{' '}
              <strong>{assignment.assignedBy?.fullName}</strong> (
              {assignment.assignedBy?.email})
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Assigned At: {formatTimestamp(assignment.assignedAt)}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ pl: 3, borderLeft: '3px solid #cfd8dc', position: 'relative' }}>
              {assignment.history?.map((item, i) => (
                <Box key={i} sx={{ position: 'relative', mb: 5 }}>
                  {/* Timeline dot */}
                  <Tooltip title={item.actionType} arrow>
                    <Box
                      sx={{
                        position: 'absolute',
                        left: '-13px',
                        top: 12,
                        backgroundColor:
                          statusColorMap[item.status] || '#ccc',
                        borderRadius: '50%',
                        width: 20,
                        height: 20,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        boxShadow: `0 0 6px ${statusColorMap[item.status] || '#aaa'}`,
                        zIndex: 1,
                      }}
                    >
                      {statusIconMap[item.actionType] || (
                        <FiberManualRecordIcon fontSize="small" />
                      )}
                    </Box>
                  </Tooltip>

                  {/* Event content */}
                  <Box ml={4}>
                    <Typography variant="caption" color="text.secondary">
                      {formatTimestamp(item.timestamp)}
                    </Typography>

                    <Paper
                      elevation={3}
                      sx={{
                        p: 2,
                        mt: 1,
                        borderRadius: 3,
                        background: statusBgColorMap[item.status] || '#f9f9f9',
                        transition: '0.3s',
                        borderLeft: `5px solid ${statusColorMap[item.status] || '#bbb'}`,
                        '&:hover': {
                          boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <Box display="flex" alignItems="center" mb={1}>
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          mr={1}
                        >
                          {item.actionType}
                        </Typography>
                        <Chip
                          label={item.status}
                          size="small"
                          sx={{
                            backgroundColor:
                              statusColorMap[item.status] || '#aaa',
                            color: '#fff',
                            fontWeight: 500,
                          }}
                        />
                      </Box>

                      <Typography variant="body2" mb={0.5}>
                        From: <strong>{item.from}</strong>
                      </Typography>

                      {item.remarks && (
                        <Typography variant="body2" mb={0.5}>
                          Remarks: {item.remarks}
                        </Typography>
                      )}

                      {item.duration && (
                        <Typography variant="body2" mb={0.5}>
                          Duration:{' '}
                          <strong>{formatDuration(item.duration)}</strong>
                        </Typography>
                      )}

                      <Box display="flex" alignItems="center" mt={1}>
                        <Avatar
                          sx={{
                            width: 26,
                            height: 26,
                            mr: 1,
                            bgcolor: '#1976d2',
                            fontSize: 13,
                          }}
                        >
                          {item.by?.fullName?.[0] || '?'}
                        </Avatar>
                        <Typography variant="caption">
                          {item.by?.fullName} ({item.by?.email})
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Scrollbars>
  );
};

export default TaskHistoryTimeline;
