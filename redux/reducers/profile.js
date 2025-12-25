import { createSlice } from '@reduxjs/toolkit';
import { create } from 'react-test-renderer';

const profile = createSlice({
  name: 'profile',
  initialState: {
    email: '',
    password: '',
  },
  reducers: {
    setEmail(state, action) {
      state.email = action.payload;
    },
    setPassword(state, action) {
      state.password = action.payload;
    },
  },
});

export const { setEmail, setPassword } = profile.actions;
export default profile.reducer;
