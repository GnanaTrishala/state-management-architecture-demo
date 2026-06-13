import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async Thunk simulating a login API call with latency
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password }, { rejectWithValue }) => {
    // Simulate 1.2s API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const normalizedUser = username.trim().toLowerCase();
    
    if (normalizedUser === 'admin' && password === 'password123') {
      return {
        username: 'admin',
        email: 'admin@state-architecture.dev',
        token: 'mock-jwt-token-xyz-101112'
      };
    } else {
      return rejectWithValue('Authentication failed. Hint: Use "admin" and "password123".');
    }
  }
);

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = {
          username: action.payload.username,
          email: action.payload.email
        };
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An unexpected error occurred.';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
