import React, { useEffect, useMemo, useState } from 'react';
import { Box, Button, CircularProgress, Grid, Paper, TextField, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectChatLoading, selectChatSending, selectMessages } from './chatSlice';
import { fetchMessages, fetchNewMessages, sendMessage } from './chatThunks';

const formatDayLabel = (iso: string) => {
  const d = dayjs(iso);
  const today = dayjs();
  const yesterday = today.subtract(1, 'day');

  if (d.isSame(today, 'day')) return '';
  if (d.isSame(yesterday, 'day')) return 'Вчера';

  const sameYear = d.isSame(today, 'year');
  return sameYear ? d.format('DD.MM') : d.format('DD.MM.YYYY');
};

const formatTime = (iso: string) => dayjs(iso).format('HH:mm');

const Chat = () => {
  const dispatch = useAppDispatch();
  const messages = useAppSelector(selectMessages);
  const loading = useAppSelector(selectChatLoading);
  const sending = useAppSelector(selectChatSending);

  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');

  const canSend = author.trim().length > 0 && message.trim().length > 0;

  const lastDatetime = useMemo(() => {
    if (messages.length === 0) return null;
    return messages[messages.length - 1].datetime;
  }, [messages]);

  useEffect(() => {
    dispatch(fetchMessages());
  }, [dispatch]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (lastDatetime) {
        dispatch(fetchNewMessages(lastDatetime));
      } else {
        dispatch(fetchMessages());
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [dispatch, lastDatetime]);

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    await dispatch(sendMessage({ author: author.trim(), message: message.trim() }));
    setMessage('');
  };

  return (
    <Grid container direction="column" spacing={2}>
      <Grid item>
        <Typography variant="h4">Chat</Typography>
      </Grid>

      <Grid item>
        <Paper variant="outlined" sx={{ p: 2, height: 420, overflowY: 'auto' }}>
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {!loading && messages.map((m) => {
            const dayLabel = formatDayLabel(m.datetime);
            const time = formatTime(m.datetime);

            return (
              <Box key={m.id} sx={{ mb: 2 }}>
                {dayLabel && (
                  <Typography variant="caption" sx={{ display: 'block', mb: 0.5, opacity: 0.8 }}>
                    {dayLabel}
                  </Typography>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="subtitle2">{m.author}</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>{time}</Typography>
                </Box>

                <Typography variant="body1">{m.message}</Typography>
              </Box>
            );
          })}
        </Paper>
      </Grid>

      <Grid item>
        <form onSubmit={submitHandler}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={8}>
              <TextField
                label="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                disabled={!canSend || sending}
              >
                Send
              </Button>
            </Grid>
          </Grid>
        </form>
      </Grid>
    </Grid>
  );
};

export default Chat;