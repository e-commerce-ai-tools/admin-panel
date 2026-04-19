import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./auth.reducer";

const reducer = combineReducers({
  auth: authReducer,
});

export type State = ReturnType<typeof reducer>;

export default reducer;
