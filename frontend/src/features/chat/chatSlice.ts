import { createSlice } from '@reduxjs/toolkit';
import type { ChatMessage } from './types';
import { fetchMessages, fetchNewMessages, sendMessage } from './chatThunks';
import type { RootState } from '../../app/store';

type ChatState = {
  items: ChatMessage[];
  loading: boolean;
  sending: boolean;
};

const initialState: ChatState = {
  items: [],
  loading: false,
  sending: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMessages.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.items = payload;
      })
      .addCase(fetchMessages.rejected, (state) => {
        state.loading = false;
      })

      .addCase(fetchNewMessages.fulfilled, (state, { payload }) => {
        if (payload.length > 0) {
          state.items = [...state.items, ...payload];
        }
      })

      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
      })
      .addCase(sendMessage.fulfilled, (state, { payload }) => {
        state.sending = false;
        state.items = [...state.items, payload];
      })
      .addCase(sendMessage.rejected, (state) => {
        state.sending = false;
      });
  },
});

export const chatReducer = chatSlice.reducer;

export const selectMessages = (state: RootState) => state.chat.items;
export const selectChatLoading = (state: RootState) => state.chat.loading;
export const selectChatSending = (state: RootState) => state.chat.sending;