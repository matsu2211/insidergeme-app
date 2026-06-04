import React, { useState } from 'react';
import { useGame } from '../hooks/useGame';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Paper,
  Stack,
  Chip,
  Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PeopleIcon from '@mui/icons-material/People';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';

const Home = () => {
  const { state, dispatch } = useGame();
  const [newPlayerName, setNewPlayerName] = useState('');
  const [newAudienceName, setNewAudienceName] = useState('');
  const navigate = useNavigate();

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      dispatch({ type: 'ADD_PLAYER_NAME', payload: newPlayerName.trim() });
      setNewPlayerName('');
    }
  };

  const handleRemovePlayer = (name: string) => {
    dispatch({ type: 'REMOVE_PLAYER_NAME', payload: name });
  };

  const handleAddAudience = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAudienceName.trim()) {
      dispatch({ type: 'ADD_AUDIENCE_NAME', payload: newAudienceName.trim() });
      setNewAudienceName('');
    }
  };

  const handleRemoveAudience = (name: string) => {
    dispatch({ type: 'REMOVE_AUDIENCE_NAME', payload: name });
  };

  const handleStartGame = () => {
    if (state.playerNames.length >= 3) {
      dispatch({ type: 'SETUP_GAME' });
      navigate('/role-check');
    }
  };

  const insiderOptions = Array.from({ length: Math.max(0, state.playerNames.length - 2) }, (_, i) => i + 1);

  return (
    <Stack spacing={3}>
      {/* Introduction Card */}
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'primary.light', border: '1px solid', borderColor: 'primary.main', opacity: 0.9 }}>
        <Typography variant="h5" color="primary.main" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
           ようこそ！
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          インサイダーゲームは、正体を隠した「インサイダー」をお題当てを通して見つけ出すゲームです。まずはプレイヤーを登録しましょう。
        </Typography>
      </Paper>

      {/* Players Section */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PeopleIcon color="primary" /> 参加プレイヤー
          <Chip label={`${state.playerNames.length}人`} size="small" color="primary" variant="outlined" sx={{ ml: 1 }} />
        </Typography>

        <Box component="form" onSubmit={handleAddPlayer} sx={{ display: 'flex', gap: 1, mt: 2, mb: 2 }}>
          <TextField
            label="プレイヤー名を入力"
            variant="outlined"
            size="small"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            fullWidth
            placeholder="例: たろう"
          />
          <Button type="submit" variant="contained" startIcon={<AddIcon />} sx={{ px: 3 }}>
            追加
          </Button>
        </Box>

        <List sx={{ bgcolor: 'background.default', borderRadius: 1 }}>
          {state.playerNames.length === 0 && (
            <Typography variant="body2" color="text.disabled" textAlign="center" py={2}>
              プレイヤーが登録されていません
            </Typography>
          )}
          {state.playerNames.map((name) => (
            <ListItem
              key={name}
              divider
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => handleRemovePlayer(name)} size="small">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              }
            >
              <ListItemText primary={name} />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Audience Section */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <RecordVoiceOverIcon color="secondary" /> オーディエンス
          <Tooltip title="質問には参加できますが、インサイダー投票はできません">
            <Chip label={`${state.audienceNames.length}人`} size="small" color="secondary" variant="outlined" sx={{ ml: 1 }} />
          </Tooltip>
        </Typography>

        <Box component="form" onSubmit={handleAddAudience} sx={{ display: 'flex', gap: 1, mt: 2, mb: 2 }}>
          <TextField
            label="オーディエンス名を入力"
            variant="outlined"
            size="small"
            value={newAudienceName}
            onChange={(e) => setNewAudienceName(e.target.value)}
            fullWidth
            placeholder="例: 花子"
          />
          <Button type="submit" variant="outlined" color="secondary" startIcon={<AddIcon />} sx={{ px: 3 }}>
            追加
          </Button>
        </Box>

        {state.audienceNames.length > 0 && (
          <List sx={{ bgcolor: 'background.default', borderRadius: 1 }}>
            {state.audienceNames.map((name) => (
              <ListItem
                key={name}
                divider
                secondaryAction={
                  <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveAudience(name)} size="small">
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                }
              >
                <ListItemText primary={name} />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      {/* Game Config Section */}
      {state.playerNames.length >= 3 && (
        <Paper sx={{ p: 3, border: '2px solid', borderColor: 'primary.main' }}>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PersonSearchIcon color="primary" /> ゲーム設定
          </Typography>

          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel id="insider-count-label">インサイダーの人数</InputLabel>
            <Select
              labelId="insider-count-label"
              value={state.insiderCount}
              label="インサイダーの人数"
              onChange={(e) => dispatch({ type: 'SET_INSIDER_COUNT', payload: Number(e.target.value) })}
            >
              {insiderOptions.map((num) => (
                <MenuItem key={num} value={num}>{num}人</MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={handleStartGame}
            startIcon={<PlayArrowIcon />}
            sx={{ mt: 3, py: 1.5, fontSize: '1.1rem' }}
          >
            ゲームを開始する
          </Button>
          <Typography variant="caption" color="error" textAlign="center" display="block" mt={1} sx={{ fontWeight: 'bold' }}>
             ※ 画面共有を停止してから開始してください
          </Typography>
        </Paper>
      )}

      {state.playerNames.length < 3 && (
        <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderColor: 'error.light', bgcolor: 'error.50' }}>
          <Typography variant="body2" color="error.main" fontWeight="bold">
            ゲームを開始するには、プレイヤーを3人以上登録してください
          </Typography>
        </Paper>
      )}
    </Stack>
  );
};

export default Home;