import React from 'react';
import { Box, CssBaseline, Typography } from '@mui/material';
import Sidebar from '../../components/Sidebar';

const Dashboard = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Sidebar */}
      <Box
        sx={{
          width: 240,
          flexShrink: 0,
          backgroundColor: '#f5f5f5',
          height: '100vh',
          borderRight: '1px solid #ddd',
        }}
      >
        <Sidebar />
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, backgroundColor: '#fafafa', minHeight: '100vh' }}
      >
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography>
          Bienvenue dans votre espace administrateur.
        </Typography>
      </Box>
    </Box>
  );
};

export default Dashboard;
