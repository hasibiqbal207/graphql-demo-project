import { Property, QueryParams, PagedResult } from '../types/property';
import { PropertyProvider, PropertyProviderError, NetworkError } from './propertyProvider';

export class RestPropertyProvider implements PropertyProvider {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  }

  private async fetchWithError(url: string, init?: RequestInit): Promise<any> {
    try {
      const response = await fetch(url, init);
      
      if (!response.ok) {
        throw new NetworkError(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new NetworkError(`Network request failed: ${error.message}`, error);
      }
      throw new PropertyProviderError('Unknown error occurred during network request');
    }
  }

  async search(params: QueryParams): Promise<PagedResult<Property>> {
    const searchParams = new URLSearchParams();
    
    if (params.search) searchParams.set('search', params.search);
    if (params.saleType) searchParams.set('saleType', params.saleType);
    if (params.propertyTypes?.length) searchParams.set('propertyTypes', params.propertyTypes.join(','));
    if (params.priceMin) searchParams.set('priceMin', params.priceMin.toString());
    if (params.priceMax) searchParams.set('priceMax', params.priceMax.toString());
    if (params.livingAreaMin) searchParams.set('livingAreaMin', params.livingAreaMin.toString());
    if (params.livingAreaMax) searchParams.set('livingAreaMax', params.livingAreaMax.toString());
    if (params.roomsMin) searchParams.set('roomsMin', params.roomsMin.toString());
    if (params.roomsMax) searchParams.set('roomsMax', params.roomsMax.toString());
    if (params.city) searchParams.set('city', params.city);
    if (params.radius) searchParams.set('radius', params.radius.toString());
    if (params.sortBy) searchParams.set('sortBy', params.sortBy);
    if (params.sortOrder) searchParams.set('sortOrder', params.sortOrder);
    if (params.page) searchParams.set('page', params.page.toString());
    if (params.perPage) searchParams.set('perPage', params.perPage.toString());

    const url = `${this.baseUrl}/properties?${searchParams.toString()}`;
    return this.fetchWithError(url);
  }

  async getById(id: string): Promise<Property | null> {
    const url = `${this.baseUrl}/properties/${id}`;
    return this.fetchWithError(url);
  }
}
