
import React, { useEffect, useState } from 'react';
import {
  Box, Grid, Typography, Paper, IconButton, Tooltip, Chip, useTheme,
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Divider, Snackbar, Alert, Avatar, Autocomplete,
  Drawer,
  CircularProgress,
  AvatarGroup
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import {
  getMyTasks, startTask, holdTask, resumeTask, completeTask, reassignTask,
  TaskHistoryAction,
  addcommentAction,
  getcommentAction
} from '../../Redux/Action/taskActions';
import { clearTaskMessages, cleattasks } from '../../Redux/Slice/taskSlice';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ReplayIcon from '@mui/icons-material/Replay';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CategoryIcon from '@mui/icons-material/Category';
import PersonIcon from '@mui/icons-material/Person';
import Scrollbars from 'react-custom-scrollbars-2';

import { getfacultiesAction } from "../../Redux/Action/supportDataAction";
import DescriptionWithReadMore from '../DescriptionWithReadMore/DescriptionWithReadMore';
import TaskHistoryTimeline from '../TaskHistoryTimeline/TaskHistoryTimeline';
import CommentIcon from '@mui/icons-material/Comment';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router-dom';
import ReopenTaskButton from '../ReopenTaskButton/ReopenTaskButton';
import dayjs from 'dayjs';

const statuses = ['OPEN', 'IN_PROGRESS', 'HOLD', 'REASSIGNED', 'COMPLETED', 'OVERDUE'];

const statusColors = {
  OPEN: '#6E6E73', // Secondary Gray
  IN_PROGRESS: '#0071E3', // Apple Blue
  HOLD: '#FF9500', // Orange
  REASSIGNED: '#AF52DE', // Purple
  COMPLETED: '#34C759', // Green
  OVERDUE: '#FF3B30', // Red
};

const statusColorsbgcard = {
  OPEN: '#F5F5F7',
  IN_PROGRESS: 'rgba(0,113,227,0.05)',
  HOLD: 'rgba(255,149,0,0.05)',
  REASSIGNED: 'rgba(175,82,222,0.05)',
  COMPLETED: 'rgba(52,199,89,0.05)',
  OVERDUE: 'rgba(255,59,48,0.05)',
};

const priorityColors = {
  HIGH: '#FF3B30',
  MEDIUM: '#FF9500',
  LOW: '#34C759',
};

const KanbanBoard = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { tasks, successMessage, error } = useSelector((state) => state.task);
  const faculties = useSelector((state) => state.supportData?.faculties?.data || []);

  const [tasksByStatus, setTasksByStatus] = useState({});
  const [holdDialog, setHoldDialog] = useState({ open: false, taskId: null });
  const [holdReason, setHoldReason] = useState('');
  const [reassignDialog, setReassignDialog] = useState({ open: false, taskId: null, userTaskId: null });
  const [selectedUsers, setSelectedUsers] = useState([]);

  useEffect(() => {
    dispatch(getMyTasks());
    dispatch(getfacultiesAction());
    return () => {
      dispatch(cleattasks())
    }
  }, [dispatch]);

  useEffect(() => {
    if (tasks) setTasksByStatus(tasks);
  }, [tasks]);

  const handleActionFromCard = (taskId, type, userTaskId) => {
    if (type === 'start') dispatch(startTask(userTaskId));
    else if (type === 'complete') dispatch(completeTask(userTaskId));
    else if (type === 'resume') dispatch(resumeTask(userTaskId));
    else if (type === 'hold') setHoldDialog({ open: true, taskId });
    else if (type === 'reassign') setReassignDialog({ open: true, taskId, userTaskId });
  };

  const confirmHold = () => {
    const task = Object.values(tasksByStatus).flat().find(t => t.id === holdDialog.taskId);
    if (task) dispatch(holdTask({ userTaskId: task.userTaskId, holdReason }));
    setHoldDialog({ open: false, taskId: null });
    setHoldReason('');
  };

  const confirmReassign = () => {
    dispatch(reassignTask({
      userTaskId: reassignDialog.userTaskId,
      newUsers: selectedUsers.map(user => user.id)
    }));
    setReassignDialog({ open: false, taskId: null, userTaskId: null });
    setSelectedUsers([]);
  };

  return (
    <Box sx={{ width: '100%', borderRadius: '24px', overflow: "hidden" }}>
      <Grid
        container
        spacing={3}
        sx={{
          flexWrap: 'nowrap',
          overflowX: 'auto',
          pb: 2,
          '&::-webkit-scrollbar': { height: 6 },
          '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
          '&::-webkit-scrollbar-thumb': { backgroundColor: '#E5E5E5', borderRadius: 4 },
          scrollbarWidth: 'thin',
          scrollbarColor: '#E5E5E5 transparent',
        }}
      >
        {statuses?.map((status) => (
          <Grid item key={status} sx={{ minWidth: { xs: 320, sm: 340 } }}>
            <Column
              status={status}
              tasks={tasksByStatus[status] || []}
              onAction={handleActionFromCard}
              theme={theme}
            />
          </Grid>
        ))}
      </Grid>

      {/* Hold Dialog */}
      <Dialog 
        open={holdDialog.open} 
        onClose={() => setHoldDialog({ open: false, taskId: null })}
        PaperProps={{ sx: { borderRadius: '20px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Reason for Suspension</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus fullWidth margin="dense" label="Specific justification"
            value={holdReason} onChange={(e) => setHoldReason(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#F5F5F7' }
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setHoldDialog({ open: false, taskId: null })} sx={{ color: '#6E6E73', fontWeight: 600 }}>Cancel</Button>
          <Button onClick={confirmHold} disabled={!holdReason} variant="contained" disableElevation sx={{ borderRadius: '10px', bgcolor: '#0071E3' }}>Confirm</Button>
        </DialogActions>
      </Dialog>

      {/* Reassign Dialog */}
      <Dialog 
        open={reassignDialog.open} 
        onClose={() => setReassignDialog({ open: false, taskId: null, userTaskId: null })}
        PaperProps={{ sx: { borderRadius: '20px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Strategic Redelegation</DialogTitle>
        <DialogContent>
          <Autocomplete
            multiple
            fullWidth
            options={faculties}
            value={selectedUsers}
            getOptionLabel={(o) => o?.fullName || ''}
            isOptionEqualToValue={(o, v) => o?.id === v?.id}
            onChange={(e, value) => setSelectedUsers(value)}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option.id}
                  label={option.fullName}
                  size="small"
                  sx={{ borderRadius: '8px', bgcolor: 'rgba(0,113,227,0.1)', color: '#0071E3', fontWeight: 600 }}
                />
              ))
            }
            renderInput={(params) => (
              <TextField 
                {...params} 
                label="Assigned clinical steward" 
                margin="normal"
                sx={{
                  '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#F5F5F7' }
                }}
              />
            )}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setReassignDialog({ open: false, taskId: null, userTaskId: null })} sx={{ color: '#6E6E73', fontWeight: 600 }}>Cancel</Button>
          <Button onClick={confirmReassign} disabled={selectedUsers.length === 0} variant="contained" disableElevation sx={{ borderRadius: '10px', bgcolor: '#0071E3' }}>Confirm</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!successMessage || !!error}
        autoHideDuration={4000}
        onClose={() => dispatch(clearTaskMessages())}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity={successMessage ? 'success' : 'error'} 
          onClose={() => dispatch(clearTaskMessages())}
          sx={{ borderRadius: '12px', fontWeight: 600 }}
        >
          {successMessage || error}
        </Alert>
      </Snackbar>
    </Box>
  );
};

const Column = ({ status, tasks, onAction, theme }) => {
  const color = statusColors[status];
  const bg = statusColorsbgcard[status];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        mb: 2, 
        p: 2, 
        backgroundColor: "#ffffff", 
        borderRadius: "16px",
        border: '1px solid #E5E5E5'
      }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: color }} />
          <Typography sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#1D1D1F', letterSpacing: '-0.01em' }}>
            {status.replace('_', ' ')}
          </Typography>
        </Box>
        <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#86868B', bgcolor: '#F5F5F7', px: 1, py: 0.25, borderRadius: '6px' }}>
          {tasks.length}
        </Typography>
      </Box>

      <Box sx={{ 
        flex: 1,
        p: 1.5, 
        borderRadius: "20px", 
        bgcolor: "#F5F5F7",
        minHeight: '60vh'
      }}>
        <Scrollbars
          style={{ height: '65vh' }}
          autoHide
          renderThumbVertical={(props) => <div {...props} style={{ backgroundColor: '#D1D1D6', borderRadius: 4 }} />}
        >
          <Box display="flex" flexDirection="column" gap={2} sx={{ pr: 1.5 }}>
            {tasks?.map((task, index) => (
              <TaskCard
                key={task.id + index}
                taskWrapper={task}
                status={status}
                onAction={onAction}
                theme={theme}
              />
            ))}
          </Box>
        </Scrollbars>
      </Box>
    </Box>
  );
};

const TaskCard = ({ taskWrapper = {}, status, onAction, theme }) => {
  const {
    taskName, description, dueDate, priority, category,
    userTaskStatus, id, userTaskId, creator, holdReason, completedAt
  } = taskWrapper;

  const [open, setopen] = useState(false);
  const [openComment, setOpenComment] = useState(false);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const { history, Comments } = useSelector((state) => state.task);
  const dispatch = useDispatch();
  const userid = useSelector((state) => state.auth.user.id);

  const getInitials = (name) => {
    if (!name) return 'NA';
    const names = name.trim().split(' ');
    return names.map(n => n[0]?.toUpperCase()).join('').slice(0, 2);
  };

  const navigate = useNavigate();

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

      setSnackbar({ open: true, message: "Insight documented successfully", severity: 'success' });
      setComment('');
      setOpenComment(false);
    } catch (err) {
      setSnackbar({ open: true, message: err || "Strategic communication failure", severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          p: 3,
          borderRadius: "16px",
          bgcolor: "#ffffff",
          border: `1px solid #E5E5E5`,
          transition: 'all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)',
          cursor: 'pointer',
          '&:hover': {
            borderColor: statusColors[status],
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            transform: 'translateY(-2px)'
          },
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          dispatch(TaskHistoryAction({ id, userid: id }));
          setopen(true);
        }}
      >
        <Box display="flex" alignItems="flex-start" gap={1.5} mb={2}>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontSize: '1rem', fontWeight: 700, color: '#1D1D1F', lineHeight: 1.4, letterSpacing: '-0.01em' }}
          >
            {taskName || 'Untitled Objective'}
          </Typography>
          <Box sx={{ 
            px: 1, py: 0.25, borderRadius: '6px', 
            bgcolor: priority === 'HIGH' ? 'rgba(255,59,48,0.1)' : priority === 'MEDIUM' ? 'rgba(255,149,0,0.1)' : 'rgba(52,199,89,0.1)',
            color: priority === 'HIGH' ? '#FF3B30' : priority === 'MEDIUM' ? '#FF9500' : '#34C759',
            fontSize: '0.625rem', fontWeight: 800, textTransform: 'uppercase'
          }}>
            {priority}
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
            <DescriptionWithReadMore description={description} />
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <CategoryIcon sx={{ fontSize: 14, color: '#86868B' }} />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#6E6E73' }}>
                    {category?.name || 'Directive'}
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Avatar sx={{ width: 18, height: 18, fontSize: '0.625rem', fontWeight: 700, bgcolor: '#F5F5F7', color: '#1D1D1F', border: '1px solid #E5E5E5' }}>
                    {getInitials(creator?.fullName)}
                </Avatar>
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#6E6E73' }}>
                    {creator?.fullName}
                </Typography>
            </Box>
        </Box>

        <Divider sx={{ my: 2, opacity: 0.5 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <AccessTimeIcon sx={{ fontSize: 13, color: '#86868B' }} />
                <Typography sx={{ fontSize: '0.75rem', color: '#86868B', fontWeight: 600 }}>
                    {dayjs(dueDate).format("MMM D, HH:mm")}
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 0.5 }}>
                {userTaskStatus === 'OPEN' && (
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); onAction(id, 'start', userTaskId); }} sx={{ color: '#34C759', bgcolor: 'rgba(52,199,89,0.1)', '&:hover': { bgcolor: 'rgba(52,199,89,0.2)' } }}>
                        <PlayArrowIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                )}
                {userTaskStatus === 'IN_PROGRESS' && (
                    <>
                        <IconButton size="small" onClick={(e) => { e.stopPropagation(); onAction(id, 'hold', userTaskId); }} sx={{ color: '#FF9500', bgcolor: 'rgba(255,149,0,0.1)', '&:hover': { bgcolor: 'rgba(255,149,0,0.2)' } }}>
                            <PauseCircleIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <IconButton size="small" onClick={(e) => { e.stopPropagation(); onAction(id, 'complete', userTaskId); }} sx={{ color: '#34C759', bgcolor: 'rgba(52,199,89,0.1)', '&:hover': { bgcolor: 'rgba(52,199,89,0.2)' } }}>
                            <CheckCircleIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                    </>
                )}
                {userTaskStatus === 'HOLD' && (
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); onAction(id, 'resume', userTaskId); }} sx={{ color: '#0071E3', bgcolor: 'rgba(0,113,227,0.1)', '&:hover': { bgcolor: 'rgba(0,113,227,0.2)' } }}>
                        <ReplayIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                )}
                <IconButton 
                    size="small" 
                    onClick={(e) => { e.stopPropagation(); setOpenComment(true); dispatch(getcommentAction(userTaskId)); }}
                    sx={{ color: '#86868B', bgcolor: '#F5F5F7', '&:hover': { bgcolor: '#E8E8ED', color: '#1D1D1F' } }}
                >
                    <CommentIcon sx={{ fontSize: 16 }} />
                </IconButton>
                {(['IN_PROGRESS', 'OPEN'].includes(status) && taskWrapper?.creator?.id === userid) && (
                    <IconButton 
                        size="small" 
                        onClick={(e) => { e.stopPropagation(); navigate("/addtask", { state: { task: taskWrapper } }); }}
                        sx={{ color: '#0071E3', bgcolor: 'rgba(0,113,227,0.1)', '&:hover': { bgcolor: 'rgba(0,113,227,0.2)' } }}
                    >
                        <EditIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                )}
            </Box>
        </Box>

        {holdReason && (
          <Typography variant="caption" sx={{ color: '#FF3B30', mt: 1.5, display: 'block', fontWeight: 600, fontStyle: 'italic' }}>
            Suspension Reason: {holdReason}
          </Typography>
        )}
      </Box>

      {/* Details & History Drawer */}
      <Drawer
        open={open}
        onClose={() => setopen(false)}
        anchor="right"
        PaperProps={{ sx: { width: { xs: "100%", md: 480 }, bgcolor: '#ffffff', borderLeft: '1px solid #E5E5E5' } }}
      >
        <TaskHistoryTimeline assignments={history?.assignments} setopen={setopen} />
      </Drawer>

      {/* Comments Drawer */}
      <Drawer 
        open={openComment} 
        onClose={() => setOpenComment(false)} 
        anchor="right"
        PaperProps={{ sx: { width: { xs: "100%", md: 480 }, bgcolor: '#ffffff', borderLeft: '1px solid #E5E5E5', display: 'flex', flexDirection: 'column' } }}
      >
          <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #F5F5F7', display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
                <Typography sx={{ fontWeight: 800, color: '#1D1D1F', fontSize: '1.125rem', letterSpacing: '-0.01em' }}>Strategic Insights</Typography>
                <Typography sx={{ color: '#86868B', fontSize: '0.8125rem', fontWeight: 500 }}>Operational commentary and feedback loop.</Typography>
            </Box>
            <IconButton onClick={() => setOpenComment(false)} size="small" sx={{ color: '#86868B' }}>
                <CheckCircleIcon sx={{ transform: 'rotate(45deg)', fontSize: 20 }} />
            </IconButton>
          </Box>

          <Box sx={{ flex: 1, overflowY: 'auto', p: 3, bgcolor: '#F5F5F7' }}>
            {Comments?.data?.length === 0 ? (
              <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, opacity: 0.5 }}>
                <CommentIcon sx={{ fontSize: 48, color: '#AEAEB2' }} />
                <Typography sx={{ color: '#86868B', fontWeight: 600 }}>No tactical insights recorded.</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {Comments?.data?.map((comment) => (
                    <Box key={comment.id} sx={{ p: 2.5, bgcolor: '#ffffff', borderRadius: '16px', border: '1px solid #E5E5E5', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography sx={{ fontWeight: 700, color: '#1D1D1F', fontSize: '0.875rem' }}>
                        {comment.commenter.fullName}
                        </Typography>
                        <Typography sx={{ color: '#86868B', fontSize: '0.75rem', fontWeight: 500 }}>
                        {dayjs(comment.createdAt).format("MMM D, HH:mm")}
                        </Typography>
                    </Box>
                    <Typography sx={{ color: '#424245', fontSize: '0.9375rem', lineHeight: 1.5 }}>{comment.message}</Typography>
                    </Box>
                ))}
              </Box>
            )}
          </Box>

          <Box sx={{ p: 3, borderTop: '1px solid #F5F5F7', bgcolor: '#ffffff' }}>
            <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Submit operational feedback..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        bgcolor: '#F5F5F7',
                        '&:hover': { bgcolor: '#E8E8ED' },
                        '&.Mui-focused': { bgcolor: '#ffffff' }
                    }
                }}
            />
            <Button
                fullWidth
                variant="contained"
                disableElevation
                onClick={handleAddComment}
                disabled={loading}
                sx={{
                    bgcolor: '#0071E3',
                    borderRadius: '12px',
                    py: 1.25,
                    fontWeight: 800,
                    textTransform: 'none',
                    fontSize: '0.9375rem',
                    "&:hover": { bgcolor: '#0077ED' }
                }}
            >
                {loading ? <CircularProgress size={20} color="inherit" /> : "Post Strategic Insight"}
            </Button>
          </Box>
      </Drawer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} sx={{ borderRadius: '12px', fontWeight: 600 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default KanbanBoard;