const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  board: [[String]],
  currentPlayer: String,
  winner: String,
  isGameOver: Boolean,
  players: {
    X: String,
    O: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Game', gameSchema);