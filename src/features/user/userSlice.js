import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async Thunk utilizing a public API to fetch profiles with loading/error mappings
export const fetchUserProfile = createAsyncThunk(
  'user/fetchUserProfile',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      
      if (!response.ok) {
        throw new Error(`Profile Fetch Failed: Server responded with status ${response.status}`);
      }
      
      const data = await response.json();
      
      // Simplify profile metadata schema
      return {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        website: data.website,
        company: data.company?.name || 'Independent',
        bio: `Software Engineer specializing in modular architectures at ${data.company?.name || 'Independent'}.`
      };
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to establish connection to profile database.');
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    clearUserProfile: (state) => {
      state.profile = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An error occurred fetching profile details.';
      });
  },
});

export const { updateProfile, clearUserProfile } = userSlice.actions;
export default userSlice.reducer;
