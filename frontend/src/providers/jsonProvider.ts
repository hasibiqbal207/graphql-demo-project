import { Property, QueryParams, PagedResult } from '../types/property';
import { PropertyProvider } from './propertyProvider';

// Sample data for testing
const sampleProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Apartment in City Center',
    description: 'Beautiful modern apartment with great views',
    address: {
      city: 'Berlin',
      region: 'Berlin',
      country: 'Germany',
    },
    coordinates: {
      lat: 52.520008,
      lng: 13.404954,
    },
    media: [
      {
        thumbUrl: 'https://picsum.photos/400/300',
      },
    ],
    price: 350000,
    currency: 'EUR',
    livingArea: 85,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    propertyType: 'apartment',
    saleType: 'buy',
    listedAt: '2024-01-15T10:00:00Z',
  },
  // Add more sample properties as needed
];

export class JsonPropertyProvider implements PropertyProvider {
  private properties: Property[];

  constructor(properties: Property[] = sampleProperties) {
    this.properties = properties;
  }

  private filterProperties(params: QueryParams): Property[] {
    return this.properties.filter((property) => {
      const matchesSearch =
        !params.search ||
        property.title.toLowerCase().includes(params.search.toLowerCase()) ||
        property.description?.toLowerCase().includes(params.search.toLowerCase());

      const matchesSaleType = !params.saleType || property.saleType === params.saleType;

      const matchesPropertyType =
        !params.propertyTypes?.length || params.propertyTypes.includes(property.propertyType);

      const matchesPrice =
        (!params.priceMin || property.price >= params.priceMin) &&
        (!params.priceMax || property.price <= params.priceMax);

      const matchesArea =
        (!params.livingAreaMin || property.livingArea >= params.livingAreaMin) &&
        (!params.livingAreaMax || property.livingArea <= params.livingAreaMax);

      const matchesRooms =
        (!params.roomsMin || property.rooms >= params.roomsMin) &&
        (!params.roomsMax || property.rooms <= params.roomsMax);

      const matchesCity =
        !params.city ||
        property.address.city.toLowerCase().includes(params.city.toLowerCase());

      return (
        matchesSearch &&
        matchesSaleType &&
        matchesPropertyType &&
        matchesPrice &&
        matchesArea &&
        matchesRooms &&
        matchesCity
      );
    });
  }

  private sortProperties(
    properties: Property[],
    sortBy: QueryParams['sortBy'],
    sortOrder: QueryParams['sortOrder']
  ): Property[] {
    return [...properties].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'livingArea':
          comparison = a.livingArea - b.livingArea;
          break;
        case 'listedAt':
        default:
          comparison = new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
          break;
      }

      return sortOrder === 'desc' ? comparison : -comparison;
    });
  }

  async search(params: QueryParams): Promise<PagedResult<Property>> {
    const filtered = this.filterProperties(params);
    const sorted = this.sortProperties(filtered, params.sortBy, params.sortOrder);

    const page = params.page || 1;
    const perPage = params.perPage || 12;
    const start = (page - 1) * perPage;
    const end = start + perPage;

    return {
      items: sorted.slice(start, end),
      total: filtered.length,
      page,
      perPage,
    };
  }

  async getById(id: string): Promise<Property | null> {
    return this.properties.find((p) => p.id === id) || null;
  }
}
