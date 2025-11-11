import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import Board from './components/Board';
import StartGame from './components/StartGame';
import { makeMove } from './api/gameApi';

function App() {
  const [game, setGame] = useState(null);

  const handleGameStart = (newGame) => {
    setGame(newGame);
  };

  const handleCellClick = async (row, col) => {
    if (!game || game.board[row][col] !== '' || game.isGameOver) return;

    try {
      const updatedGame = await makeMove(game._id, row, col);
      setGame(updatedGame);
    } catch (error) {
      console.error('Error making move:', error);
    }
  };

  return (
    <Container maxWidth="md">
      <Typography
        variant="h2"
        align="center"
        sx={{ my: 4, fontWeight: 'bold', color: 'primary.main' }}
      >
        Tic Tac Toe
      </Typography>

      {!game ? (
        <StartGame onGameStart={handleGameStart} />
      ) : (
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            {game.isGameOver
              ? game.winner
                ? `Winner: ${game.players[game.winner]}`
                : "It's a draw!"
              : `Current Player: ${game.players[game.currentPlayer]}`}
          </Typography>
          <Board
            board={game.board}
            onCellClick={handleCellClick}
            disabled={game.isGameOver}
          />
        </Box>
      )}
    </Container>
  );
}

export default App;