const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// Create a new game
router.post('/new', async (req, res) => {
  try {
    const game = new Game({
      board: [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
      ],
      currentPlayer: 'X',
      winner: null,
      isGameOver: false,
      players: {
        X: req.body.playerX || 'Player X',
        O: req.body.playerO || 'Player O'
      }
    });
    await game.save();
    res.status(201).json(game);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get game by ID
router.get('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Make a move
router.post('/:id/move', async (req, res) => {
  try {
    const { row, col } = req.body;
    const game = await Game.findById(req.params.id);
    
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    if (game.isGameOver) {
      return res.status(400).json({ message: 'Game is already over' });
    }
    
    if (game.board[row][col] !== '') {
      return res.status(400).json({ message: 'Invalid move' });
    }
    
    game.board[row][col] = game.currentPlayer;
    
    // Check for winner
    if (checkWinner(game.board, game.currentPlayer)) {
      game.winner = game.currentPlayer;
      game.isGameOver = true;
    } else if (isBoardFull(game.board)) {
      game.isGameOver = true;
    } else {
      game.currentPlayer = game.currentPlayer === 'X' ? 'O' : 'X';
    }
    
    await game.save();
    res.json(game);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Helper functions
function checkWinner(board, player) {
  // Check rows
  for (let i = 0; i < 3; i++) {
    if (board[i][0] === player && board[i][1] === player && board[i][2] === player) {
      return true;
    }
  }
  
  // Check columns
  for (let i = 0; i < 3; i++) {
    if (board[0][i] === player && board[1][i] === player && board[2][i] === player) {
      return true;
    }
  }
  
  // Check diagonals
  if (board[0][0] === player && board[1][1] === player && board[2][2] === player) {
    return true;
  }
  if (board[0][2] === player && board[1][1] === player && board[2][0] === player) {
    return true;
  }
  
  return false;
}

function isBoardFull(board) {
  return board.every(row => row.every(cell => cell !== ''));
}

module.exports = router;