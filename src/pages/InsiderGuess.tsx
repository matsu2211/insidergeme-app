import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import {
  Button,
  Typography,
  Paper,
  Stack,
  Box,
  IconButton,
  Card,
  CardContent,
  Chip,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { Player, HistoryItem } from '../types';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import HistoryIcon from '@mui/icons-material/History';
import HowToVoteIcon from '@mui/icons-material/HowToVote';
import { keyframes } from '@emotion/react';

const blink = keyframes`
  50% {
    opacity: 0;
  }
`;

const InsiderGuess = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const { players, timer, isTimerRunning, timerDurationMinutes, history } = state;

  // Initialize votes state
  const [votes, setVotes] = useState<{[key: string]: number}>(() => 
    players.reduce((acc: {[key: string]: number}, player: Player) => {
      acc[player.name] = 0;
      return acc;
    }, {})
  );

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    } else if (timer === 0 && isTimerRunning) {
      dispatch({ type: 'STOP_TIMER' });
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timer, dispatch]);


  const handleVoteChange = (playerName: string, delta: number) => {
    setVotes(prevVotes => ({
      ...prevVotes,
      [playerName]: Math.max(0, prevVotes[playerName] + delta),
    }));
  };

  const handleCountVotes = () => {
    const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
    if (totalVotes === 0) {
      alert('投票が行われていません。プレイヤーを選んで投票してください。');
      return;
    }

    const maxVotes = Math.max(...Object.values(votes));
    const mostVotedPlayers = Object.keys(votes).filter(name => votes[name] === maxVotes);

    // If there is a tie, the insider team wins.
    if (mostVotedPlayers.length !== 1) {
      dispatch({ type: 'SET_RESULT', payload: 'インサイダーチームの勝利' });
      navigate('/result');
      return;
    }

    const guessedPlayerName = mostVotedPlayers[0];
    const guessedPlayer = players.find((p: Player) => p.name === guessedPlayerName);

    if (guessedPlayer?.role === 'insider') {
      dispatch({ type: 'SET_RESULT', payload: '市民チームの勝利' });
    } else {
      dispatch({ type: 'SET_RESULT', payload: 'インサイダーチームの勝利' });
    }

    navigate('/result');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleDurationChange = (amount: number) => {
    const newDuration = Math.max(1, timerDurationMinutes + amount);
    dispatch({ type: 'SET_TIMER_DURATION', payload: newDuration });
  };

  const getAnswerChipColor = (answer: string): 'error' | 'info' | 'success' => {
    switch (answer) {
      case 'はい': return 'error';
      case 'いいえ': return 'info';
      default: return 'success';
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto' }}>
      <Grid container spacing={3}>
        {/* Left: Voting Section */}
        <Grid xs={12} md={7} lg={8}>
          <Paper elevation={3} sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
              <HowToVoteIcon color="primary" />
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                インサイダー投票
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              話し合いの結果をもとに、インサイダーだと思う人に投票してください。<br />
              最多得票者が一人のみで、かつその人がインサイダーなら市民チームの勝利です。
            </Typography>

            <Grid container spacing={2}>
              {players.map((player: Player) => (
                <Grid key={player.name} xs={12} sm={6}>
                  <Card 
                    variant="outlined" 
                    sx={{ 
                      borderRadius: 3,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
                      borderColor: votes[player.name] > 0 ? 'primary.main' : 'divider',
                      borderWidth: votes[player.name] > 0 ? 2 : 1,
                    }}
                  >
                    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {player.name}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <IconButton size="small" onClick={() => handleVoteChange(player.name, -1)} color="inherit">
                            <RemoveCircleOutlineIcon fontSize="small" />
                          </IconButton>
                          <Typography variant="h4" sx={{ fontWeight: 700, minWidth: 40, textAlign: 'center', color: 'primary.main' }}>
                            {votes[player.name]}
                          </Typography>
                          <IconButton size="small" onClick={() => handleVoteChange(player.name, 1)} color="primary">
                            <AddCircleOutlineIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 'auto', pt: 4 }}>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleCountVotes}
                startIcon={<HowToVoteIcon />}
                sx={{ py: 2, fontSize: '1.2rem', borderRadius: 10 }}
              >
                開票する
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right: Timer and History */}
        <Grid xs={12} md={5} lg={4}>
          <Stack spacing={3}>
            {/* Timer Card */}
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, gap: 1.5 }}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    bgcolor: isTimerRunning ? 'secondary.main' : 'grey.400',
                    animation: isTimerRunning ? `${blink} 1s linear infinite` : 'none',
                  }}
                />
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
                  DISCUSSION TIME
                </Typography>
              </Box>
              
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  bgcolor: 'background.default',
                  py: 1,
                  borderRadius: 2,
                  mb: 2,
                  color: timer <= 30 ? 'secondary.main' : 'text.primary',
                }}
              >
                {formatTime(timer)}
              </Typography>

              <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                <IconButton size="small" onClick={() => handleDurationChange(-1)} disabled={isTimerRunning || timerDurationMinutes <= 1}>
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => dispatch({ type: isTimerRunning ? 'STOP_TIMER' : 'START_TIMER' })}
                  startIcon={isTimerRunning ? <PauseIcon /> : <PlayArrowIcon />}
                  sx={{ borderRadius: 10, px: 3 }}
                >
                  {isTimerRunning ? '停止' : '再開'}
                </Button>
                <IconButton size="small" onClick={() => handleDurationChange(1)} disabled={isTimerRunning}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Paper>

            {/* Compact History List */}
            <Paper elevation={3} sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', maxHeight: '400px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <HistoryIcon fontSize="small" color="action" />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  質問の振り返り
                </Typography>
              </Box>
              <Divider sx={{ mb: 1 }} />
              <List sx={{ overflow: 'auto', p: 0 }}>
                {history.length === 0 && (
                  <Typography variant="body2" color="text.disabled" textAlign="center" py={2}>
                    履歴がありません
                  </Typography>
                )}
                {history.map((item: HistoryItem, index: number) => (
                  <ListItem key={index} sx={{ px: 1, py: 0.5 }}>
                    <ListItemText
                      primary={
                        <Stack direction="row" spacing={1} alignItems="flex-start">
                          <Chip label={item.answer} size="small" color={getAnswerChipColor(item.answer)} sx={{ height: 18, fontSize: '0.65rem', fontWeight: 'bold' }} />
                          <Typography variant="caption" sx={{ fontWeight: 500, lineHeight: 1.2 }}>
                            {item.question}
                          </Typography>
                        </Stack>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>

            <Button variant="text" size="small" color="inherit" onClick={() => navigate('/guess-topic')}>
              一つ前の画面に戻る
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default InsiderGuess;
