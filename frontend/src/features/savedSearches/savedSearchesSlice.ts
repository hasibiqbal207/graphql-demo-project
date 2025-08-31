import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PropertyType, SaleType } from '../../types/property';

interface SavedSearch {
  id: string;
  name: string;
  filters: {
    search: string;
    saleType: SaleType | null;
    propertyTypes: PropertyType[];
    priceRange: {
      min: number | null;
      max: number | null;
    };
    livingAreaRange: {
      min: number | null;
      max: number | null;
    };
    roomsRange: {
      min: number | null;
      max: number | null;
    };
    city: string;
    radius: number | null;
  };
  createdAt: string;
}

interface SavedSearchesState {
  searches: SavedSearch[];
}

const STORAGE_KEY = 'property-search-saved-searches';

// Load saved searches from localStorage
const loadSavedSearches = (): SavedSearch[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Failed to load saved searches:', error);
    return [];
  }
};

const initialState: SavedSearchesState = {
  searches: loadSavedSearches(),
};

export const savedSearchesSlice = createSlice({
  name: 'savedSearches',
  initialState,
  reducers: {
    addSavedSearch: (state, action: PayloadAction<Omit<SavedSearch, 'id' | 'createdAt'>>) => {
      const newSearch: SavedSearch = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      state.searches.push(newSearch);
      // Save to localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.searches));
      } catch (error) {
        console.error('Failed to save search:', error);
      }
    },
    removeSavedSearch: (state, action: PayloadAction<string>) => {
      state.searches = state.searches.filter(search => search.id !== action.payload);
      // Update localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.searches));
      } catch (error) {
        console.error('Failed to update saved searches:', error);
      }
    },
  },
});

export const { addSavedSearch, removeSavedSearch } = savedSearchesSlice.actions;

export default savedSearchesSlice.reducer;
