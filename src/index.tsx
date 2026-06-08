import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { GameProvider } from './context/GameContext';
import { createTheme, ThemeProvider } from '@mui/material/styles'; // Import ThemeProvider and createTheme

const theme = createTheme({
  palette: {
    primary: {
      main: '#2d3436', // Darker slate for better contrast
    },
    secondary: {
      main: '#d63031', // A clear, punchy red
    },
    background: {
      default: '#f9f9f9',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Noto Sans JP", "Montserrat", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 900, letterSpacing: '-0.02em' },
    h2: { fontWeight: 900, letterSpacing: '-0.01em' },
    h3: { fontWeight: 900, letterSpacing: '-0.01em' },
    h4: { fontWeight: 700, letterSpacing: '0.01em' },
    h5: { fontWeight: 700, letterSpacing: '0.01em' },
    h6: { fontWeight: 700, letterSpacing: '0.01em' },
    subtitle1: { fontWeight: 500, lineHeight: 1.6 },
    subtitle2: { fontWeight: 700, lineHeight: 1.6 },
    body1: { fontWeight: 400, lineHeight: 1.7, letterSpacing: '0.02em' },
    body2: { fontWeight: 400, lineHeight: 1.7, letterSpacing: '0.02em' },
    button: { fontWeight: 700, letterSpacing: '0.05em', textTransform: 'none' },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        },
      },
    },
  },
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}> {/* Wrap the entire app with ThemeProvider */}
      <GameProvider>
        <App />
      </GameProvider>
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
