import React, { useState } from 'react';
import {
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
  TextField,
  Typography,
} from '@mui/material';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import { useDispatch } from 'react-redux';
import {
  reopenoverduetaskAction,
  reopentaskAction,
} from '../../Redux/Action/taskActions'; // Adjust import path as needed

const ReopenTaskButton = ({ task, fromadmin = false, fromdue = false }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [newDueDate, setNewDueDate] = useState('');
  const [error, setError] = useState('');

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setNewDueDate('');
    setError('');
  };

  const handleConfirm = () => {
    if (fromdue) {
      if (!newDueDate) {
        setError('New due date is required');
        return;
      }
      const now = new Date();
      const selectedDate = new Date(newDueDate);
      if (selectedDate <= now) {
        setError('Due date must be in the future');
        return;
      }

      dispatch(
        reopenoverduetaskAction({
          id: task?.userTaskId,
          newDueDate,
          fromadmin: fromadmin,
        })
      );
    } else {
      dispatch(reopentaskAction({ task, fromadmin }));
    }

    setOpen(false);
    setNewDueDate('');
    setError('');
  };

  return (
    <>
      <Tooltip title="Reopen task" arrow>
        <IconButton size="small" sx={{ color: '#db2222ff' }} onClick={handleClick}>
          <AutorenewIcon />
        </IconButton>
      </Tooltip>

      <Dialog open={open} onClose={handleClose}>
        <Box onClick={(e) => e.stopPropagation()}>
          <DialogTitle>Reopen Task?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to reopen this task? This will move it back to active status.
            </DialogContentText>

            {fromdue && (
              <Box mt={2}>
                <TextField
                  label="New Due Date"
                  type="datetime-local"
                  fullWidth
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  error={!!error}
                  helperText={error}
                />
              </Box>
            )}
          </DialogContent>

          <DialogActions>
            <Button onClick={handleClose} color="inherit">
              Cancel
            </Button>
            <Button onClick={handleConfirm} variant="contained" color="error">
              Reopen
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
};

export default ReopenTaskButton;
