import React, { useEffect, useState } from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    CircularProgress,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { alltasksforadminACTION, getadminfilterAction, getmyfilterAction, getmygivenfilterAction, getMyTasks, mygivenTaskAction } from '../../Redux/Action/taskActions';
import { getfacultiesAction, getTaskCategoryAction } from '../../Redux/Action/supportDataAction';

const AdminTaskFilter = ({ current }) => {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.task);
    const categories = useSelector(
        (state) => state.supportData?.taskCategory?.data || []
    );

    const faculties = useSelector(
        (state) => state.supportData?.faculties?.data || []
    );

    console.log(current);

    useEffect(() => {
        dispatch(getTaskCategoryAction());
        dispatch(getfacultiesAction());

    }, [dispatch]);

    const [filters, setFilters] = useState({
        search: '',
        priority: '',
        categoryId: '',
        startDate: '',
        endDate: '',
        singleuserid: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });
    };
    const handleSubmit = () => {
        const query = new URLSearchParams(
            Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''))
        ).toString();

        if (current === "admin") {
            dispatch(getadminfilterAction(`?${query}`));
        } else if (current === "mytask") {
            dispatch(getmyfilterAction(`?${query}`));
        } else if (current === "giventask") {
            dispatch(getmygivenfilterAction(`?${query}`));
        }
    };


    const handleReset = () => {
        setFilters({
            search: '',
            priority: '',
            categoryId: '',
            startDate: '',
            endDate: '',
            singleuserid: ''
        });

        if (current === "admin") {
            dispatch(alltasksforadminACTION());
        } else if (current === "mytask") {
            dispatch(getMyTasks());
        } else if (current === "giventask") {
            dispatch(mygivenTaskAction());
        }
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
                maxWidth: 1100,
                mx: 'auto',
                mt: 2,
            }}
        >
            <Typography variant="subtitle1" mb={1}>
                Filter Tasks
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
                    label="Search"
                    variant="outlined"
                    size="small"
                    value={filters.search}
                    onChange={handleChange}
                    sx={fieldStyle}
                />

                <FormControl size="small" sx={fieldStyle}>
                    <InputLabel>Priority</InputLabel>
                    <Select
                        name="priority"
                        value={filters.priority}
                        onChange={handleChange}
                        label="Priority"
                    >
                        <MenuItem value="">All</MenuItem>
                        {['LOW', 'MEDIUM', 'HIGH'].map((level) => (
                            <MenuItem key={level} value={level}>
                                {level}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl size="small" sx={fieldStyle}>
                    <InputLabel>Category</InputLabel>
                    <Select
                        name="categoryId"
                        value={filters.categoryId}
                        onChange={handleChange}
                        label="Category"
                    >
                        {/* <MenuItem value="">All</MenuItem> */}
                        {categories.map((cat) => (
                            <MenuItem key={cat.id} value={cat.id}>
                                {cat.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>


                <FormControl size="small" sx={fieldStyle}>
                    <InputLabel>Users</InputLabel>
                    <Select
                        name="singleuserid"
                        value={filters.singleuserid}
                        onChange={handleChange}
                        label="User"
                    >
                        {/* <MenuItem value="">All</MenuItem> */}
                        {faculties?.map((cat) => (
                            <MenuItem key={cat.id} value={cat.id}>
                                {cat.fullName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    name="startDate"
                    type="date"
                    label="Start"
                    InputLabelProps={{ shrink: true }}
                    value={filters.startDate}
                    onChange={handleChange}
                    size="small"
                    sx={fieldStyle}
                />

                <TextField
                    name="endDate"
                    type="date"
                    label="End"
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

            {error && (
                <Typography color="error" mt={1}>
                    {error}
                </Typography>
            )}
        </Box>
    );
};

export default AdminTaskFilter;
