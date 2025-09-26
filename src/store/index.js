// src/store/index.js
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import candidateSlice from './slices/candidateSlice';
import interviewSlice from './slices/interviewSlice';
import dashboardSlice from './slices/dashboardSlice';

const rootReducer = combineReducers({
  candidates: candidateSlice,
  interview: interviewSlice,
  dashboard: dashboardSlice
});

const persistConfig = {
  key: 'ai-interview-assistant',
  storage,
  whitelist: ['candidates', 'interview'] // Only persist candidates and interview data
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);
