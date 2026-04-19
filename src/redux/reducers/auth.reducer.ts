import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IUser } from "../../entities/User";

const ACCESS_TOKEN_KEY = "access_token";

interface State {
  accessToken: string | null;
  user: IUser | null;
}

const { reducer: authReducer, actions } = createSlice({
  name: "auth",
  initialState: {
    accessToken: localStorage.getItem(ACCESS_TOKEN_KEY),
    user: null,
  } as State,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      localStorage.setItem(ACCESS_TOKEN_KEY, action.payload);

      return {
        ...state,
        accessToken: action.payload,
      };
    },
    clearAccessToken: (state) => {
      localStorage.removeItem(ACCESS_TOKEN_KEY);

      return {
        ...state,
        user: null,
        accessToken: null,
      };
    },
    setUser: (state, action: PayloadAction<IUser>) => ({
      ...state,
      user: action.payload,
    }),
  },
});

export const { setAccessToken, setUser, clearAccessToken } = actions;

export default authReducer;
