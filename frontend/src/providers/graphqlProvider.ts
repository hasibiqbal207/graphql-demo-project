import { GraphQLClient } from 'graphql-request';
import { Property, QueryParams, PagedResult } from '../types/property';
import { PropertyProvider, PropertyProviderError, NetworkError } from './propertyProvider';
import { SEARCH_PROPERTIES, GET_PROPERTY } from '../graphql/queries/properties';

export class GraphQLPropertyProvider implements PropertyProvider {
  private client: GraphQLClient;

  constructor(endpoint: string) {
    this.client = new GraphQLClient(endpoint);
  }

  async search(params: QueryParams): Promise<PagedResult<Property>> {
    try {
      const variables = {
        search: params.search ? `%${params.search}%` : null,
        saleType: params.saleType,
        propertyTypes: params.propertyTypes,
        priceMin: params.priceMin,
        priceMax: params.priceMax,
        livingAreaMin: params.livingAreaMin,
        livingAreaMax: params.livingAreaMax,
        roomsMin: params.roomsMin,
        roomsMax: params.roomsMax,
        city: params.city ? `%${params.city}%` : null,
        radius: params.radius,
        sortBy: params.sortBy,
        sortOrder: params.sortOrder?.toUpperCase(),
        page: (params.page - 1) * (params.perPage || 12), // Convert to offset
        perPage: params.perPage || 12,
      };

      const data = await this.client.request(SEARCH_PROPERTIES, variables);

      return {
        items: data.properties,
        total: data.propertiesAggregate.count,
        page: params.page || 1,
        perPage: params.perPage || 12,
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new NetworkError(`GraphQL query failed: ${error.message}`, error);
      }
      throw new PropertyProviderError('Unknown error occurred during GraphQL query');
    }
  }

  async getById(id: string): Promise<Property | null> {
    try {
      const data = await this.client.request(GET_PROPERTY, { id });
      return data.property || null;
    } catch (error) {
      if (error instanceof Error) {
        throw new NetworkError(`GraphQL query failed: ${error.message}`, error);
      }
      throw new PropertyProviderError('Unknown error occurred during GraphQL query');
    }
  }
}
