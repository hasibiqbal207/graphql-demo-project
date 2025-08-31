export type PropertyType = 'house' | 'apartment' | 'land' | 'new_build' | 'commercial';
export type SaleType = 'buy' | 'rent';

export interface Address {
  city: string;
  region?: string;
  country?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Media {
  thumbUrl: string;
}

export interface Property {
  id: string;
  title: string;
  description?: string;
  address: Address;
  coordinates?: Coordinates;
  media?: Media[];
  price: number;
  currency: 'EUR';
  livingArea: number;
  rooms: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType: PropertyType;
  saleType: SaleType;
  listedAt: string;
}

export interface QueryParams {
  search?: string;
  saleType?: SaleType;
  propertyTypes?: PropertyType[];
  priceMin?: number;
  priceMax?: number;
  livingAreaMin?: number;
  livingAreaMax?: number;
  roomsMin?: number;
  roomsMax?: number;
  city?: string;
  radius?: number;
  sortBy?: 'listedAt' | 'price' | 'livingArea';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  perPage?: number;
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
}
