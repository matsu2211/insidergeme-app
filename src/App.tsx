import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

import Home from './pages/Home';
import RoleCheck from './pages/RoleCheck';
import QuestionPhase from './pages/QuestionPhase';
import GuessTopic from './pages/GuessTopic';
import InsiderGuess from './pages/InsiderGuess';
import Result from './pages/Result';
import Rules from './pages/Rules';

import { 
  CssBaseline, 
  Container, 
  Typography, 
  ThemeProvider, 
  createTheme,
  AppBar,
  Toolbar,
  Button
} from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2b3a67', // Deep Navy
      light: '#e8eaf6',
    },
    secondary: {
      main: '#d32f2f', // Sophisticated Red
      light: '#ffebee',
    },
    background: {
      default: '#fcfcfd', // Almost white but slightly warm
      paper: '#ffffff',
    },
    text: {
      primary: '#1a252f', // Darker blue-grey for primary text
      secondary: '#455a64', // Darker grey for secondary text
    },
  },
  typography: {
    fontFamily: '"Zen Maru Gothic", "M PLUS Rounded 1c", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-0.02em' },
    h4: { fontWeight: 800, letterSpacing: '-0.01em' },
    h5: { fontWeight: 800 },
    h6: { fontWeight: 800 },
    body1: { fontWeight: 500 },
    body2: { fontWeight: 500 },
    button: { fontWeight: 800 },
    subtitle1: { fontWeight: 700 },
    subtitle2: { fontWeight: 700 },
    overline: { fontWeight: 800 },
  },
  shape: {
    borderRadius: 16, // Much rounder and softer
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(0,0,0,0.08)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2b3a67 0%, #495d92 100%)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0px 8px 24px rgba(149, 157, 165, 0.1)',
          border: '1px solid rgba(0, 0, 0, 0.03)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)', // Modern glassmorphism look
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        },
      },
    },
  },
});

const AppContent = () => {
  const location = useLocation();
  const isWidePage = ['/question-phase', '/insider-guess', '/rules'].includes(location.pathname);

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid rgba(0,0,0,0.05)', bgcolor: 'white', color: 'primary.main' }}>
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            🕵️‍♂️ インサイダーゲーム
          </Typography>
          <Button component={Link} to="/rules" color="inherit">ルール</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth={isWidePage ? 'lg' : 'sm'} sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/role-check" element={<RoleCheck />} />
          <Route path="/question-phase" element={<QuestionPhase />} />
          <Route path="/guess-topic" element={<GuessTopic />} />
          <Route path="/insider-guess" element={<InsiderGuess />} />
          <Route path="/result" element={<Result />} />
          <Route path="/rules" element={<Rules />} />
        </Routes>
      </Container>
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <HashRouter>
        <CssBaseline />
        <AppContent />
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;



