import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PropertyType, SaleType } from '../../types/property';

interface FiltersState {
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
  sortBy: 'listedAt' | 'price' | 'livingArea';
  sortOrder: 'asc' | 'desc';
  page: number;
  perPage: number;
}

const initialState: FiltersState = {
  search: '',
  saleType: null,
  propertyTypes: [],
  priceRange: {
    min: null,
    max: null,
  },
  livingAreaRange: {
    min: null,
    max: null,
  },
  roomsRange: {
    min: null,
    max: null,
  },
  city: '',
  radius: null,
  sortBy: 'listedAt',
  sortOrder: 'desc',
  page: 1,
  perPage: 12,
};

export const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1; // Reset page when search changes
    },
    setSaleType: (state, action: PayloadAction<SaleType | null>) => {
      state.saleType = action.payload;
      state.page = 1;
    },
    setPropertyTypes: (state, action: PayloadAction<PropertyType[]>) => {
      state.propertyTypes = action.payload;
      state.page = 1;
    },
    setPriceRange: (state, action: PayloadAction<{ min: number | null; max: number | null }>) => {
      state.priceRange = action.payload;
      state.page = 1;
    },
    setLivingAreaRange: (state, action: PayloadAction<{ min: number | null; max: number | null }>) => {
      state.livingAreaRange = action.payload;
      state.page = 1;
    },
    setRoomsRange: (state, action: PayloadAction<{ min: number | null; max: number | null }>) => {
      state.roomsRange = action.payload;
      state.page = 1;
    },
    setCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
      state.page = 1;
    },
    setRadius: (state, action: PayloadAction<number | null>) => {
      state.radius = action.payload;
      state.page = 1;
    },
    setSort: (state, action: PayloadAction<{ sortBy: FiltersState['sortBy']; sortOrder: FiltersState['sortOrder'] }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setPerPage: (state, action: PayloadAction<number>) => {
      state.perPage = action.payload;
      state.page = 1;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  setSaleType,
  setPropertyTypes,
  setPriceRange,
  setLivingAreaRange,
  setRoomsRange,
  setCity,
  setRadius,
  setSort,
  setPage,
  setPerPage,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
