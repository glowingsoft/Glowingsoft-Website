import {
  combineReducers,
  configureStore,
  createAction,
} from '@reduxjs/toolkit';
// import { categoriesApi } from './Reducer/categories';
import { userSlice } from './slice/userSlice';
import { contactUsApi } from './Reducer/contact-us-api';

export const resetStore = createAction('RESET_STORE');

const appReducer = combineReducers({
  userSlice: userSlice.reducer,
  // [categoriesApi.reducerPath]: categoriesApi.reducer,
  [contactUsApi.reducerPath]: contactUsApi.reducer,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === resetStore.type) {
    state = undefined;
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      contactUsApi.middleware,
      // categoriesApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
