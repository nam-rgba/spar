import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types/user.type";

import storage from "redux-persist/lib/storage";

import { persistReducer, type PersistConfig } from "redux-persist";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  accessToken?: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  accessToken: null,
};

const authSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{
        user: User;
        isAuthenticated: boolean;
        accessToken?: string | null;
        refreshToken?: string | null;
      }>,
    ) {
      state.user = action.payload.user;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.accessToken = action.payload.accessToken;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.accessToken = null;
    },
  },
});

const persistAuthConfig: PersistConfig<AuthState> = {
  key: "auth",
  //@ts-ignore
  storage: storage.default,
};

export const persitedAuthReducer = persistReducer(
  persistAuthConfig,
  authSlice.reducer,
);

export const { loginSuccess, logout } = authSlice.actions;
