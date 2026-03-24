import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  FilterprojectAction,
  getallprojectsaction,
} from '../../Redux/Action/projectActions';

const ProjectFilter = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.project || {});

  const [filters, setFilters] = useState({
    search: '',
    startDate: '',
    endDate: '',
  });

  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    setLocalError(''); // reset local error
  };

  const handleSubmit = () => {
    const { search, startDate, endDate } = filters;

    // Ensure at least one filter is applied
    if (!search && !startDate && !endDate) {
      setLocalError('Please provide at least one filter');
      return;
    }

    // Validate date range
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      setLocalError('Start date cannot be after end date');
      return;
    }

    const query = new URLSearchParams(
      Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v.trim() !== '')
      )
    ).toString();

    dispatch(FilterprojectAction(`?${query}`));
  };

  const handleReset = () => {
    setFilters({
      search: '',
      startDate: '',
      endDate: '',
    });
    setLocalError('');
    dispatch(getallprojectsaction());
  };

  const fieldStyle = {
    width: '170px',
    height: '40px',
  };

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
        backgroundColor: '#fff',
        mx: 'auto',
        mt: 2,
      }}
    >
      <Typography variant="subtitle1" mb={1} color="black">
        Filter Projects
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <TextField
          name="search"
          label="Project Name"
          variant="outlined"
          size="small"
          value={filters.search}
          onChange={handleChange}
          sx={fieldStyle}
        />

        <TextField
          name="startDate"
          type="date"
          label="Start Date"
          InputLabelProps={{ shrink: true }}
          value={filters.startDate}
          onChange={handleChange}
          size="small"
          sx={fieldStyle}
        />

        <TextField
          name="endDate"
          type="date"
          label="End Date"
          InputLabelProps={{ shrink: true }}
          value={filters.endDate}
          onChange={handleChange}
          size="small"
          sx={fieldStyle}
        />

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          sx={{ height: '40px', minWidth: '100px' }}
        >
          {loading ? <CircularProgress size={20} /> : 'Apply'}
        </Button>

        <Button
          variant="outlined"
          onClick={handleReset}
          sx={{ height: '40px', minWidth: '80px' }}
        >
          Reset
        </Button>
      </Box>

      {(error || localError) && (
        <Typography color="error" mt={1}>
          {localError || error}
        </Typography>
      )}
    </Box>
  );
};

export default ProjectFilter;
