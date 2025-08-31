import { http, HttpResponse, graphql } from 'msw';
import { Property } from '../../types/property';

const mockProperties: Property[] = [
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
  // Add more mock properties as needed
];

// REST Handlers
export const restHandlers = [
  http.get('/api/properties', ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const perPage = Number(url.searchParams.get('perPage')) || 12;
    const start = (page - 1) * perPage;
    const end = start + perPage;

    return HttpResponse.json({
      items: mockProperties.slice(start, end),
      total: mockProperties.length,
      page,
      perPage,
    });
  }),

  http.get('/api/properties/:id', ({ params }) => {
    const { id } = params;
    const property = mockProperties.find(p => p.id === id);

    if (!property) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(property);
  }),
];

// GraphQL Handlers
export const graphqlHandlers = [
  graphql.query('SearchProperties', ({ variables }) => {
    const page = variables.page || 1;
    const perPage = variables.perPage || 12;
    const start = (page - 1) * perPage;
    const end = start + perPage;

    return HttpResponse.json({
      data: {
        properties: mockProperties.slice(start, end),
        propertiesAggregate: {
          count: mockProperties.length,
        },
      },
    });
  }),

  graphql.query('GetProperty', ({ variables }) => {
    const property = mockProperties.find(p => p.id === variables.id);

    if (!property) {
      return HttpResponse.json({
        data: {
          property: null,
        },
      });
    }

    return HttpResponse.json({
      data: {
        property,
      },
    });
  }),
];

export const handlers = [...restHandlers, ...graphqlHandlers];
