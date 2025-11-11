import React from 'react';
import { Box, Paper, Typography, styled } from '@mui/material';

const StyledCell = styled(Paper)(({ theme }) => ({
  width: '100px',
  height: '100px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontSize: '2.5rem',
  fontWeight: 'bold',
  '&:hover': {
    backgroundColor: theme.palette.grey[100],
  },
}));

const Board = ({ board, onCellClick, disabled }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 2,
        width: 'fit-content',
        margin: '0 auto',
      }}
    >
      {board.map((row, i) =>
        row.map((cell, j) => (
          <StyledCell
            key={`${i}-${j}`}
            elevation={3}
            onClick={() => !disabled && onCellClick(i, j)}
            sx={{
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
          >
            <Typography variant="h3" color={cell === 'X' ? 'primary' : 'secondary'}>
              {cell}
            </Typography>
          </StyledCell>
        ))
      )}
    </Box>
  );
};

export default Board;