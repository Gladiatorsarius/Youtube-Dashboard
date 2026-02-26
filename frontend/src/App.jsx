
import React from 'react';
import AccountManager from './components/AccountManager';
import UploadEditor from './components/UploadEditor';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { ThemeProvider, CssBaseline, createTheme, Container, Typography, Divider } from '@mui/material';

const theme = createTheme({
  palette: {
    background: {
      default: '#f7f7f8',
    },
    primary: {
      main: '#c4302b', // YouTube red
    },
    secondary: {
      main: '#111',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary">
          YouTube Dashboard
        </Typography>
        <AccountManager />
        <Divider sx={{ my: 4 }} />
        <UploadEditor />
        <Divider sx={{ my: 4 }} />
        <AnalyticsDashboard />
      </Container>
    </ThemeProvider>
  );
}
