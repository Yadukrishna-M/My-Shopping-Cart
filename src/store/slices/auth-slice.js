import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: false, // Initial state: Not logged in
  user: null, // Optional: Store user information if needed
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.isLoggedIn = true;
      state.user = action.payload; // Update user information if provided
    },
    logout(state) {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export const selectIsLoggedIn = (state) => state.auth.isLoggedIn; // Selector for isLoggedIn

export default authSlice.reducer;