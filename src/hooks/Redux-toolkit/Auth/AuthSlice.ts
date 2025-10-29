import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../../lib/supabaseConfig";

interface userState {
  user: any;
  token: string | undefined;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: userState = {
  user: [],
  token: "",
  loading: false,
  error: null,
  isAuthenticated: false,
};

// Sign Up thunk
export const signUpThunk = createAsyncThunk(
  "auth/signup",
  async (
    { email, password }: { email: string; password: string },
    thunkAPI
  ) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if(error) return thunkAPI.rejectWithValue(error.message)
    return data
  }
);

// Sign In thunk
export const signInThunk = createAsyncThunk(
  "auth/signin",
  async (
    { email, password }: { email: string; password: string },
    thunkAPI
  ) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return thunkAPI.rejectWithValue(error.message);
    return data;
  }
);

// Sign Out thunk
export const signOutThunk = createAsyncThunk(
  "auth/signout",
  async (_, thunkAPI) => {
    const { error } = await supabase.auth.signOut();
    if (error) return thunkAPI.rejectWithValue(error.message);
    return null;
  }
);

// Get current session thunk
export const getCurrentSession = createAsyncThunk(
  "auth/getSession",
  async (_, thunkAPI) => {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) return thunkAPI.rejectWithValue(error.message);
    return session;
  }
);

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
    // Sign Up cases
    .addCase(signUpThunk.pending, (state) => {
        state.loading = true
        state.error = null
    })
    .addCase(signUpThunk.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.session?.access_token
        state.isAuthenticated = !!action.payload.session
        localStorage.setItem("token", action.payload.session?.access_token as string)
    })
    .addCase(signUpThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
    })
    // Sign In cases
    .addCase(signInThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(signInThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.session?.access_token;
      state.isAuthenticated = true;
      localStorage.setItem("token", action.payload.session?.access_token as string);
    })
    .addCase(signInThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    })
    // Sign Out cases
    .addCase(signOutThunk.fulfilled, (state) => {
      state.user = [];
      state.token = "";
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    })
    // Get Session cases
    .addCase(getCurrentSession.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(getCurrentSession.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload) {
        state.user = action.payload.user;
        state.token = action.payload.access_token;
        state.isAuthenticated = true;
      }
    })
    .addCase(getCurrentSession.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    })
  },
});

export const { clearError } = AuthSlice.actions;
export default AuthSlice.reducer;
