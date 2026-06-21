import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import { userReducer } from './slices/user';
import { patientReducer } from './slices/patient';
import { persistedRecordingReducer } from './persist-config';

const rootReducer = combineReducers({
  user: userReducer,
  patient: patientReducer,
  recording: persistedRecordingReducer,
});

export function createStore(preloadedState?: State) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });
}

export const store = createStore();
export const persistor = persistStore(store);

export type State = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof createStore>;
export type AppDispatch = AppStore['dispatch'];
