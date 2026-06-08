import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import {
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  Typography,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Stack,
  Tooltip,
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import { HistoryItem } from '../types';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { keyframes } from '@emotion/react';

const blink = keyframes`
  50% {
    opacity: 0;
  }
`;

const QuestionPhase = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const { players, audienceNames, timer, isTimerRunning, history, timerDurationMinutes } = state;

  const [questioner, setQuestioner] = useState('');
  const [question, setQuestion] = useState('');

  const allQuestioners = [...players.map(p => p.name), ...audienceNames].sort();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    } else if (timer === 0 && isTimerRunning) {
      dispatch({ type: 'STOP_TIMER' });
      dispatch({ type: 'SET_RESULT', payload: '時間切れ（お題が当たりませんでした）' });
      navigate('/result');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timer, dispatch, navigate]);

  const handleAnswerSelect = (newAnswer: string) => {
    if (questioner && question) {
      dispatch({
        type: 'ADD_HISTORY',
        payload: { playerName: questioner, question, answer: newAnswer },
      });
      setQuestion('');
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getAnswerChipColor = (answer: string): 'error' | 'info' | 'success' => {
    switch (answer) {
      case 'はい':
        return 'error';
      case 'いいえ':
        return 'info';
      case 'わからない':
        return 'success';
      default:
        return 'success'; // Fallback
    }
  };

  const handleDurationChange = (amount: number) => {
    const newDuration = Math.max(1, timerDurationMinutes + amount); // 1分未満にはしない
    dispatch({ type: 'SET_TIMER_DURATION', payload: newDuration });
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto' }}>
      <Grid container spacing={3}>
        {/* Left Section: Timer and Controls */}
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
                    bgcolor: isTimerRunning ? 'error.main' : 'grey.400',
                    animation: isTimerRunning ? `${blink} 1s linear infinite` : 'none',
                  }}
                />
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
                  TIME REMAINING
                </Typography>
              </Box>
              
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  bgcolor: 'background.default',
                  py: 2,
                  borderRadius: 2,
                  mb: 3,
                  color: timer <= 30 ? 'secondary.main' : 'text.primary',
                }}
              >
                {formatTime(timer)}
              </Typography>

              <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
                <Tooltip title="1分減らす">
                  <span>
                    <IconButton onClick={() => handleDurationChange(-1)} disabled={isTimerRunning || timerDurationMinutes <= 1}>
                      <RemoveIcon />
                    </IconButton>
                  </span>
                </Tooltip>
                
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => dispatch({ type: isTimerRunning ? 'STOP_TIMER' : 'START_TIMER' })}
                  startIcon={isTimerRunning ? <PauseIcon /> : <PlayArrowIcon />}
                  color={isTimerRunning ? 'secondary' : 'primary'}
                  sx={{ px: 4, borderRadius: 10 }}
                >
                  {isTimerRunning ? '一時停止' : 'スタート'}
                </Button>

                <Tooltip title="1分増やす">
                  <span>
                    <IconButton onClick={() => handleDurationChange(1)} disabled={isTimerRunning}>
                      <AddIcon />
                    </IconButton>
                  </span>
                </Tooltip>
              </Stack>
            </Paper>

            {/* Input Card */}
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                質問を記録
              </Typography>
              <Stack spacing={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>質問者</InputLabel>
                  <Select value={questioner} label="質問者" onChange={(e) => setQuestioner(e.target.value)}>
                    {allQuestioners.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
                  </Select>
                </FormControl>
                
                <TextField
                  fullWidth
                  size="small"
                  label="質問内容"
                  placeholder="例: それは食べ物ですか？"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />

                <Grid container spacing={1}>
                  <Grid xs={4}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="secondary"
                      onClick={() => handleAnswerSelect('はい')}
                      sx={{ fontWeight: 'bold' }}
                    >
                      はい
                    </Button>
                  </Grid>
                  <Grid xs={4}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      onClick={() => handleAnswerSelect('いいえ')}
                      sx={{ fontWeight: 'bold' }}
                    >
                      いいえ
                    </Button>
                  </Grid>
                  <Grid xs={4}>
                    <Button
                      fullWidth
                      variant="outlined"
                      color="success"
                      onClick={() => handleAnswerSelect('わからない')}
                      sx={{ fontWeight: 'bold', px: 0 }}
                    >
                      不明
                    </Button>
                  </Grid>
                </Grid>
              </Stack>
            </Paper>

            {/* Navigation Buttons */}
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                color="success"
                fullWidth
                onClick={() => navigate('/guess-topic')}
                sx={{ py: 1.5 }}
              >
                お題推測へ
              </Button>
            </Stack>
            <Button size="small" variant="text" color="inherit" onClick={() => navigate('/')}>
              ホームに戻る
            </Button>
          </Stack>
        </Grid>

        {/* Right Section: Question History */}
        <Grid xs={12} md={7} lg={8}>
          <Paper elevation={3} sx={{ p: 3, height: '100%', minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                質問履歴
              </Typography>
              <Chip label={`${history.length} 件の質問`} size="small" variant="outlined" />
            </Box>
            
            <List sx={{ 
              flexGrow: 1, 
              overflow: 'auto', 
              bgcolor: 'background.default', 
              borderRadius: 2,
              p: 1
            }}>
              {history.length === 0 && (
                <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                  <Typography variant="body2">まだ質問がありません</Typography>
                </Box>
              )}
              {history.map((item: HistoryItem, index: number) => (
                <ListItem
                  key={index}
                  sx={{ 
                    mb: 1, 
                    bgcolor: 'background.paper', 
                    borderRadius: 2,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                  }}
                  secondaryAction={
                    <Chip
                      label={item.answer}
                      color={getAnswerChipColor(item.answer)}
                      size="small"
                      sx={{ fontWeight: 'bold', minWidth: 70 }}
                    />
                  }
                >
                  <ListItemText
                    primary={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, minWidth: 60 }}>
                          {item.playerName}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {item.question}
                        </Typography>
                      </Stack>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default QuestionPhase;
