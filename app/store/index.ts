import { configureStore } from '@reduxjs/toolkit';

// Import slices
import schedulingReducer from './slices/schedulingSlice';
import databaseReducer from './slices/databaseSlice';

export const store = configureStore({
  reducer: {
    scheduling: schedulingReducer,
    db: databaseReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
