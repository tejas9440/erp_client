import React, { useState } from 'react';
import { Typography, Tooltip, Box, Link } from '@mui/material';

const DescriptionWithReadMore = ({ description }) => {
  const [expanded, setExpanded] = useState(false);
  const limit = 28;

  if (!description) {
    return (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontSize: '0.9rem', fontWeight: 400, mb: 1 }}
      >
        No description
      </Typography>
    );
  }

  const isLong = description.length > limit;
  const displayText = expanded ? description : description.slice(0, limit);

  return (
    <Tooltip title={description} arrow>
      <Box sx={{ mb: 1 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontSize: '0.9rem', fontWeight: 400, display: 'inline' }}
        >
          {displayText}
          {isLong && !expanded && '... '}
        </Typography>
        {isLong && (
          <Link
            component="button"
            onClick={(e) => {
              e.stopPropagation(); // avoid triggering card click
              setExpanded((prev) => !prev);
            }}
            underline="hover"
            sx={{
              fontSize: '0.8rem',
              fontWeight: 500,
              color: 'primary.main',
              ml: 0.5,
            }}
          >
            {expanded ? 'Read Less' : 'Read More'}
          </Link>
        )}
      </Box>
    </Tooltip>
  );
};

export default DescriptionWithReadMore;
