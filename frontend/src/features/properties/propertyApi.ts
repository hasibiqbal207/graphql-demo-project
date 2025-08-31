import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Property, QueryParams, PagedResult } from '../../types/property';

// This will be replaced with your actual API base URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const propertyApi = createApi({
  reducerPath: 'propertyApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    searchProperties: builder.query<PagedResult<Property>, QueryParams>({
      query: (params) => ({
        url: '/properties',
        method: 'GET',
        params: {
          search: params.search,
          saleType: params.saleType,
          propertyTypes: params.propertyTypes?.join(','),
          priceMin: params.priceMin,
          priceMax: params.priceMax,
          livingAreaMin: params.livingAreaMin,
          livingAreaMax: params.livingAreaMax,
          roomsMin: params.roomsMin,
          roomsMax: params.roomsMax,
          city: params.city,
          radius: params.radius,
          sortBy: params.sortBy,
          sortOrder: params.sortOrder,
          page: params.page,
          perPage: params.perPage,
        },
      }),
    }),
    getPropertyById: builder.query<Property, string>({
      query: (id) => `/properties/${id}`,
    }),
  }),
});

export const {
  useSearchPropertiesQuery,
  useGetPropertyByIdQuery,
} = propertyApi;
