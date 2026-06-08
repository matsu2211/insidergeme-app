import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import {
  Box,
  Button,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
} from '@mui/material';
import CelebrationIcon from '@mui/icons-material/Celebration';
import ReplayIcon from '@mui/icons-material/Replay';

import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

const Result = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const { gameResult, players, topic, genre } = state;

  const handleRestart = () => {
    dispatch({ type: 'RESET_GAME' });
    navigate('/');
  };

  const isCitizenWin = gameResult === '市民チームの勝利';
  const isTimeUp = gameResult?.includes('時間切れ');

  const getResultIcon = () => {
    if (isTimeUp) return <HourglassEmptyIcon sx={{ fontSize: 60, color: 'text.secondary' }} />;
    return <CelebrationIcon sx={{ fontSize: 60, color: isCitizenWin ? 'primary.main' : 'secondary.main' }} />;
  };

  const getResultColor = () => {
    if (isTimeUp) return 'text.secondary';
    return isCitizenWin ? 'primary.main' : 'secondary.main';
  };

  return (
    <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" component="h2" gutterBottom>
        ゲーム結果
      </Typography>
      
      <Box sx={{ my: 4 }}>
        {getResultIcon()}
        <Typography variant="h3" component="p" sx={{ fontWeight: 'bold', color: getResultColor() }}>
          {gameResult}
        </Typography>
      </Box>
      
      <Typography variant="h6">正解のお題は「{topic}」でした</Typography>
      {genre && (
        <Typography variant="subtitle1" color="text.secondary">
          （ジャンル: {genre}）
        </Typography>
      )}
      
      <Divider sx={{ my: 3 }} />

      <Typography variant="h6">プレイヤーの役割</Typography>
      <List sx={{ maxWidth: 400, mx: 'auto', textAlign: 'left' }}>
        {players.map((player) => (
          <ListItem key={player.name}>
            <ListItemText primary={player.name} />
            <Chip 
              label={player.role === 'insider' ? 'インサイダー' : '市民'}
              color={player.role === 'insider' ? 'secondary' : 'default'}
            />
          </ListItem>
        ))}
      </List>

      <Box sx={{ mt: 5 }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<ReplayIcon />}
          onClick={handleRestart}
          sx={{ fontWeight: 'bold' }}
        >
          もう一度遊ぶ
        </Button>
      </Box>
    </Paper>
  );
};

export default Result;
