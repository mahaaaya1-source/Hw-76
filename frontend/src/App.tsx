import React from 'react';
import { Container, CssBaseline } from '@mui/material';
import Chat from './features/chat/Chat';

const App = () => {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 2 }}>
        <Chat />
      </Container>
    </>
  );
};

export default App;