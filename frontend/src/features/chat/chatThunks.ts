import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';
import type { ChatMessage, MessageMutation } from './types';

export const fetchMessages = createAsyncThunk<ChatMessage[]>(
  'chat/fetchMessages',
  async () => {
    const { data } = await axiosApi.get<ChatMessage[]>('/messages');
    return data;
  }
);

export const fetchNewMessages = createAsyncThunk<ChatMessage[], string>(
  'chat/fetchNewMessages',
  async (datetime) => {
    const { data } = await axiosApi.get<ChatMessage[]>('/messages', {
      params: { datetime },
    });
    return data;
  }
);

export const sendMessage = createAsyncThunk<ChatMessage, MessageMutation>(
  'chat/sendMessage',
  async (mutation) => {
    const { data } = await axiosApi.post<ChatMessage>('/messages', mutation);
    return data;
  }
);