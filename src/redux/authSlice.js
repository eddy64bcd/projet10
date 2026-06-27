import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:3001/api/v1/user";

// Thunk : login. Un thunk gère une action asynchrone (appel API)
// et dispatch automatiquement pending/fulfilled/rejected.
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      return rejectWithValue("Invalid email or password");
    }

    const data = await response.json();
    return data.body.token;
  }
);

// Thunk : récupération du profil
export const fetchUserProfile = createAsyncThunk(
  "auth/fetchUserProfile",
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;

    const response = await fetch(`${API_URL}/profile`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return rejectWithValue("Impossible de récupérer le profil");
    }

    const data = await response.json();
    return data.body;
  }
);

// Thunk : mise à jour du nom
export const updateUserName = createAsyncThunk(
  "auth/updateUserName",
  async ({ userName }, { getState, rejectWithValue }) => {
    const token = getState().auth.token;

    const response = await fetch(`${API_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ userName }),
    });

    if (!response.ok) {
      return rejectWithValue("Impossible de sauvegarder le nom");
    }

    const data = await response.json();
    return data.body;
  }
);

const initialState = {
  token: localStorage.getItem("token") || sessionStorage.getItem("token") || null,
  isLoggedIn: !!(localStorage.getItem("token") || sessionStorage.getItem("token")),
  firstName: "",
  lastName: "",
  userName: "",
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isLoggedIn = false;
      state.firstName = "";
      state.lastName = "";
      state.userName = "";
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload;
        state.isLoggedIn = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Profil
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.firstName = action.payload.firstName;
        state.lastName = action.payload.lastName;
        state.userName = action.payload.userName;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Mise à jour du nom
      .addCase(updateUserName.fulfilled, (state, action) => {
        state.userName = action.payload.userName;
      })
      .addCase(updateUserName.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
