import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { createGame } from '../api/gameApi';

const StartGame = ({ onGameStart }) => {
  const [playerX, setPlayerX] = useState('');
  const [playerO, setPlayerO] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const game = await createGame(playerX || 'Player X', playerO || 'Player O');
      onGameStart(game);
    } catch (error) {
      console.error('Error starting game:', error);
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        maxWidth: 400,
        mx: 'auto',
        mt: 4,
      }}
    >
      <Typography variant="h4" align="center" gutterBottom>
        Start New Game
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <TextField
          label="Player X Name"
          value={playerX}
          onChange={(e) => setPlayerX(e.target.value)}
          fullWidth
        />
        <TextField
          label="Player O Name"
          value={playerO}
          onChange={(e) => setPlayerO(e.target.value)}
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          fullWidth
        >
          Start Game
        </Button>
      </Box>
    </Paper>
  );
};

export default StartGame;