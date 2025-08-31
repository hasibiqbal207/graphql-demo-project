import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import filtersReducer from '../features/filters/filtersSlice';
import savedSearchesReducer from '../features/savedSearches/savedSearchesSlice';
import { propertyApi } from '../features/properties/propertyApi';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    savedSearches: savedSearchesReducer,
    [propertyApi.reducerPath]: propertyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(propertyApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
