import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const createGame = async (playerX, playerO) => {
  const response = await axios.post(`${API_URL}/games/new`, { playerX, playerO });
  return response.data;
};

export const getGame = async (gameId) => {
  const response = await axios.get(`${API_URL}/games/${gameId}`);
  return response.data;
};

export const makeMove = async (gameId, row, col) => {
  const response = await axios.post(`${API_URL}/games/${gameId}/move`, { row, col });
  return response.data;
};