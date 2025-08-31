import { Property, QueryParams, PagedResult } from '../types/property';

export interface PropertyProvider {
  search(params: QueryParams): Promise<PagedResult<Property>>;
  getById(id: string): Promise<Property | null>;
}

// Base error class for property providers
export class PropertyProviderError extends Error {
  constructor(message: string, public cause?: unknown) {
    super(message);
    this.name = 'PropertyProviderError';
  }
}

// Specific error types
export class NetworkError extends PropertyProviderError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = 'NetworkError';
  }
}

export class ValidationError extends PropertyProviderError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = 'ValidationError';
  }
}
