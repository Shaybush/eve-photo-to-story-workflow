import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserState, User } from './types';

const initialState: UserState = {
  isLogged: false,
  isLoading: false,
  data: null,
  baseRoute: '/patients',
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<{ user: User | null; isLogged: boolean }>) => {
      const { user, isLogged } = action.payload;
      state.isLogged = isLogged;
      state.data = user;
      state.baseRoute = user?.role === 2 ? '/patients/detail' : '/patients';
    },
    showLoginSpinner: (state) => {
      // debugger;
      state.isLoading = true;
    },
    hideLoginSpinner: (state) => {
      state.isLoading = false;
    },
    clearUser: (state) => {
      state.isLogged = false;
      state.data = null;
      state.baseRoute = '/patients';
    }
  },
});

export const { updateUser, showLoginSpinner, hideLoginSpinner, clearUser } = userSlice.actions;
export const userReducer = userSlice.reducer;
