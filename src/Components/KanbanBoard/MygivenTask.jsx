import React, { useEffect, useState, } from 'react';
import {
    Box,
    Grid,
    Typography,
    Paper,
    Chip,
    Divider,
    Avatar,
    Snackbar,
    Alert,
    Drawer,
    Tooltip,
    IconButton,
    CircularProgress,
    TextField,
    Button,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CategoryIcon from '@mui/icons-material/Category';
import { useDispatch, useSelector } from 'react-redux';
import { addcommentAction, getcommentAction, mygivenTaskAction, TaskHistoryAction } from '../../Redux/Action/taskActions';
import Scrollbars from 'react-custom-scrollbars-2';
import { clearTaskMessages, cleattasks } from '../../Redux/Slice/taskSlice';
import TaskHistoryTimeline from '../TaskHistoryTimeline/TaskHistoryTimeline';
import DescriptionWithReadMore from '../DescriptionWithReadMore/DescriptionWithReadMore';
import CommentIcon from '@mui/icons-material/Comment';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import ReopenTaskButton from '../ReopenTaskButton/ReopenTaskButton';


const statusColors = {
    OPEN: '#607D8B', // Muted Blue-Grey
    IN_PROGRESS: '#2196F3', // Vibrant Blue
    HOLD: '#FFC107', // Amber Yellow
    REASSIGNED: '#4CAF50', // Forest Green
    COMPLETED: '#7B1FA2', // Deep Purple
    OVERDUE: '#D32F2F', // Strong Red
};

const statusColorsbgcard = {
    OPEN: '#ECEFF1', // Light Grey-Blue
    IN_PROGRESS: '#E3F2FD', // Very Light Blue
    HOLD: '#FFFDE7', // Pale Yellow
    REASSIGNED: '#E8F5E9', // Light Green
    COMPLETED: '#F3E5F5', // Very Light Purple
    OVERDUE: '#FFEBEE', // Pale Red
};

const priorityColors = {
    HIGH: 'error.main',
    MEDIUM: 'warning.main',
    LOW: 'success.main',
};

const MygivenTask = () => {
    const { tasks, history, successMessage, error, Comments } = useSelector((state) => state.task);

    // console.log(history);

    const dispatch = useDispatch()
    const [open, setopen] = useState(false)

    useEffect(() => {

        dispatch(mygivenTaskAction())
        return () => {
            dispatch(cleattasks())
        }
    }, [dispatch])


    return (
        <Box sx={{ p: 1, bgcolor: '#0080ff3c', width: '100%', borderRadius: 4 }}>
            <Grid container spacing={3} sx={{
                flexWrap: 'nowrap',
                overflowX: 'auto',
                '&::-webkit-scrollbar': {
                    height: 6,
                },
                '&::-webkit-scrollbar-track': {
                    backgroundColor: 'transparent',
                },
                '&::-webkit-scrollbar-thumb': {
                    backgroundColor: '#64748b', // slate-500
                    borderRadius: 4,
                    transition: 'background-color 0.3s',
                },
                '&:hover::-webkit-scrollbar-thumb': {
                    backgroundColor: '#94a3b8', // slate-400 on hover
                },
                scrollbarWidth: 'thin', // Firefox
                scrollbarColor: '#64748b transparent',

            }}
                className="scroll-container">
                {Object.entries(tasks || {}).map(([status, taskList]) => (
                    <Grid item key={status} sx={{ minWidth: { xs: 320, sm: 330 } }}>
                        <Box>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}
                                sx={{ p: 1.2, backgroundColor: statusColorsbgcard[status], borderRadius: "15px" }}>
                                <Typography variant="h6" fontWeight="bold" sx={{ color: statusColors[status] }}>
                                    {status.replace('_', ' ')}
                                </Typography>
                                <Chip label={taskList.length} size="small" sx={{ bgcolor: statusColors[status], color: '#fff' }} />
                            </Box>

                            <Box
                                sx={{
                                    p: 0,
                                    py: 2,
                                    borderRadius: 4,
                                    bgcolor: statusColorsbgcard[status],
                                    height: '60vh',
                                    overflow: 'hidden',
                                }}

                            >
                                <Scrollbars
                                    style={{ height: '100%' }}
                                    renderTrackVertical={(props) => (
                                        <div
                                            {...props}
                                            style={{
                                                position: 'absolute',
                                                width: '2px',
                                                right: 2,
                                                bottom: 2,
                                                top: 2,
                                                borderRadius: 4,
                                                backgroundColor: statusColorsbgcard[status],
                                                transition: 'background-color 0.3s ease',
                                            }}
                                        />
                                    )}
                                    renderThumbVertical={(props) => (
                                        <div
                                            {...props}
                                            style={{
                                                backgroundColor: statusColors[status],
                                                borderRadius: 4,
                                                transition: 'background-color 0.3s ease',
                                            }}
                                        />
                                    )}
                                >
                                    <Box display="flex" flexDirection="column" gap={2} sx={{ p: 1 }}>
                                        {taskList.map((task) => (
                                            <TaskCard key={task.userTaskId} task={task} status={status} setopen={setopen} Comments={Comments} />
                                        ))}
                                    </Box>
                                </Scrollbars>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
            <Snackbar
                open={!!successMessage || !!error}
                autoHideDuration={4000}
                onClose={() => dispatch(clearTaskMessages())}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity={successMessage ? 'success' : 'error'} onClose={() => dispatch(clearTaskMessages())}>
                    {successMessage || error}
                </Alert>
            </Snackbar>

            <Drawer open={open} onClose={() => setopen(false)} sx={{ height: "100%", width: { xs: "100%", sm: "100%", md: "450px" }, }}>
                <TaskHistoryTimeline assignments={history?.assignments} setopen={setopen} />

            </Drawer>
        </Box>
    );
};

const TaskCard = ({ task, status, setopen, Comments }) => {
    const {
        taskName,
        description,
        dueDate,
        priority,
        category,
        creator,
        assignedTo,
        completedAt,
        startedAt,
        holdReason,
        userTaskId
    } = task;



    const dispatch = useDispatch()
    const getInitials = (name) => {
        if (!name) return 'NA';
        const names = name.trim().split(' ');
        return names.map(n => n[0]?.toUpperCase()).join('').slice(0, 2);
    };

    const [openComment, setOpenComment] = useState(false);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });


    const handleAddComment = async () => {
        if (!comment.trim()) {
            setSnackbar({ open: true, message: "Comment cannot be empty", severity: 'warning' });
            return;
        }

        setLoading(true);
        try {
            await dispatch(
                addcommentAction({
                    userTaskId: userTaskId,
                    message: comment.trim(),
                })
            ).unwrap();

            setSnackbar({ open: true, message: "Comment added successfully", severity: 'success' });
            setComment('');
            setOpenComment(false);
        } catch (err) {
            setSnackbar({ open: true, message: err || "Failed to add comment", severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const navigate = useNavigate()

    return (
        <>
            <Box
                sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: statusColorsbgcard[status],
                    border: `2px solid ${statusColors[status]}`,
                    boxShadow: `inset 0 2px 50px ${statusColorsbgcard[status]}`,
                    transition: '0.4s',
                    fontFamily: `'Inter', 'Segoe UI', 'Roboto', sans-serif`,
                    '&:hover': {
                        transform: 'translateY(-4px)',
                        border: "2px solid",
                        boxShadow: `inset 0 0px 0px ${statusColors[status]}`,
                        scale: 1.023

                    },
                    cursor: "pointer"
                }}
                onClick={(e) => {
                    e.preventDefault()
                    dispatch(TaskHistoryAction({
                        id: task?.id,
                        userid: task?.assignedTo?.id
                    }))
                    setopen(true)

                }}
            >

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ flexGrow: 1, lineHeight: 1.3 }}
                        noWrap
                    >
                        {taskName}
                    </Typography>
                    <Chip
                        size="small"
                        label={priority}
                        sx={{
                            bgcolor: priorityColors[priority] || 'info.main',
                            color: '#fff',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            letterSpacing: 0.5,
                            textTransform: 'uppercase',
                        }}
                    />
                </Box>

                <DescriptionWithReadMore description={description} />

                <Divider sx={{ mb: 1 }} />

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <CategoryIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {category?.name || 'Uncategorized'}
                    </Typography>
                </Box>

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Avatar
                        alt={creator?.fullName}
                        sx={{
                            width: 20,
                            height: 20,
                            fontSize: 12,
                            fontWeight: 600,
                            bgcolor: '#3f51b5',
                        }}
                    >
                        {getInitials(assignedTo?.fullName || 'N/A')}
                    </Avatar>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {assignedTo?.fullName || 'N/A'}
                    </Typography>
                </Box>


                <Box display="flex" alignItems="center" gap={0.5} flexWrap="wrap">
                    <AccessTimeIcon fontSize="small" sx={{ color: 'text.secondary' }} />

                    <Typography
                        variant="caption"
                        sx={{ fontSize: '0.75rem', color: 'text.secondary', fontWeight: 500 }}
                    >
                        Due:&nbsp;
                        {new Date(dueDate).toLocaleString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                        })}
                    </Typography>

                    {status === 'COMPLETED' && (
                        <Typography
                            variant="caption"
                            sx={{ fontSize: '0.75rem', color: 'success.main', fontWeight: 500 }}
                        >
                            | Completed:&nbsp;
                            {new Date(completedAt).toLocaleString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </Typography>
                    )}
                    {status === 'IN_PROGRESS' && (
                        <Typography
                            variant="caption"
                            sx={{ fontSize: '0.75rem', color: 'success.main', fontWeight: 500 }}
                        >
                            | Started:&nbsp;
                            {new Date(startedAt).toLocaleString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </Typography>
                    )}

                    <Tooltip title="Add Comment" arrow>
                        <IconButton
                            size="small"
                            sx={{ color: '#5c6bc0' }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenComment(true);
                                dispatch(getcommentAction(userTaskId))
                            }}
                        >
                            <CommentIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>


                    {
                        (status === 'IN_PROGRESS' || status === "OPEN") && (
                            <Tooltip title="Edit Task" arrow>
                                <IconButton
                                    size="small"
                                    sx={{ color: '#223edbff' }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        navigate("/addtask", {
                                            state: {
                                                task: task
                                            }
                                        });
                                    }}
                                >
                                    <EditIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )
                    }

                    {status === 'COMPLETED' && <ReopenTaskButton task={task} fromadmin={false} />}
                    {status === 'OVERDUE' && <ReopenTaskButton task={task} fromdue={true} fromadmin={false} />}

                </Box>
                {holdReason && (
                    <Typography
                        variant="caption"
                        color="error.main"
                        fontStyle="italic"
                        sx={{ fontWeight: 500, fontSize: '0.75rem', mb: 1 }}
                    >
                        Hold: {holdReason}
                    </Typography>
                )}
            </Box>

            <Drawer open={openComment} onClose={() => setOpenComment(false)} anchor="right" sx={{ zIndex: 1300 }}>
                <Box sx={{ width: 500, maxWidth: '100%', display: 'flex', flexDirection: 'column', height: '100%', bgcolor: '#0d0d0d' }}>
                    <Box sx={{ px: 3, py: 2, borderBottom: '1px solid #444' }}>
                        <Typography variant="h6" color='gray'>Comments</Typography>
                    </Box>

                    <Box sx={{ flex: 1, overflowY: 'auto', px: 3, py: 2 }}>
                        {Comments?.data?.length === 0 ? (
                            <Typography variant="body2" sx={{ color: '#888' }}>No comments yet.</Typography>
                        ) : (
                            Comments?.data?.map((comment) => (
                                <Box key={comment.id} sx={{ mb: 2, p: 2, bgcolor: '#1e1e1e', borderRadius: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                        <Typography variant="subtitle2" fontWeight={600} color='gray'>
                                            {comment.commenter.fullName}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: '#aaa' }}>
                                            {new Date(comment.createdAt).toLocaleString()}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ color: '#ddd' }}>{comment.message}</Typography>
                                </Box>
                            ))
                        )}
                    </Box>

                    <Box sx={{ borderTop: '1px solid #444', px: 3, py: 2 }}>
                        <TextField
                            multiline
                            fullWidth
                            minRows={3}
                            placeholder="Type your comment..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            disabled={loading}
                            autoFocus
                            sx={{
                                mb: 2,
                                '& .MuiInputBase-root': {
                                    bgcolor: '#1e1e1e',
                                    color: '#fff',
                                },
                            }}
                        />
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            <Button variant="contained" color="secondary" sx={{
                                mr: 1,
                                color: '#ffffff',
                                fontWeight: 600,
                                borderRadius: '12px',
                                textTransform: 'none',
                                px: 3,
                                fontSize: '0.95rem',
                                border: '1px solid transparent',
                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                                transition: 'all 0.25s ease-in-out',
                                '&:hover': {
                                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
                                },
                                '&:active': {
                                    transform: 'scale(0.98)',
                                },
                            }}
                                onClick={() => {
                                    setOpenComment(false)
                                }}
                                disabled={loading}
                            >
                                Cancel
                            </Button>
                            <Button variant="contained" onClick={handleAddComment} sx={{
                                backgroundColor: '#2563eb',
                                color: '#ffffff',
                                fontWeight: 600,
                                borderRadius: '12px',
                                textTransform: 'none',
                                px: 3,
                                fontSize: '0.95rem',
                                border: '1px solid transparent',
                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                                transition: 'all 0.25s ease-in-out',
                                '&:hover': {
                                    backgroundColor: '#1d4ed8',
                                    borderColor: '#1d4ed8',
                                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
                                },
                                '&:active': {
                                    transform: 'scale(0.98)',
                                },
                            }} disabled={loading}>
                                {loading ? <CircularProgress size={20} /> : "Submit"}
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Drawer>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
                    {snackbar.message}
                </Alert>
            </Snackbar>


        </>
    );
};

export default MygivenTask;
