import { configureStore } from "@reduxjs/toolkit";
import pasteReducer from "./redux/slice-redux-paste";

export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
});
