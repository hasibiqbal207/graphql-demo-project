import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PropertyCard from '../../components/PropertyCard';
import { Property } from '../../types/property';

const mockProperty: Property = {
  id: '1',
  title: 'Test Property',
  description: 'A test property description',
  address: {
    city: 'Berlin',
    region: 'Berlin',
    country: 'Germany',
  },
  price: 500000,
  currency: 'EUR',
  livingArea: 100,
  rooms: 4,
  bedrooms: 2,
  bathrooms: 1,
  propertyType: 'apartment',
  saleType: 'buy',
  listedAt: '2024-01-15T10:00:00Z',
  media: [{ thumbUrl: 'test-image.jpg' }],
};

describe('PropertyCard', () => {
  it('displays property information correctly', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByText('For Sale')).toBeInTheDocument();
    expect(screen.getByText('apartment')).toBeInTheDocument();
    expect(screen.getByText('100 m²')).toBeInTheDocument();
    expect(screen.getByText('4 rooms')).toBeInTheDocument();
  });

  it('formats price correctly', () => {
    render(<PropertyCard property={mockProperty} />);
    
    // Price should be formatted as 500.000 € (German format)
    expect(screen.getByText('500.000 €')).toBeInTheDocument();
  });

  it('shows rental price with /month for rent properties', () => {
    const rentalProperty: Property = {
      ...mockProperty,
      saleType: 'rent',
      price: 1500,
    };

    render(<PropertyCard property={rentalProperty} />);
    
    expect(screen.getByText('1.500 €/month')).toBeInTheDocument();
  });

  it('displays placeholder image when no media is provided', () => {
    const propertyWithoutImage: Property = {
      ...mockProperty,
      media: undefined,
    };

    render(<PropertyCard property={propertyWithoutImage} />);
    
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/placeholder-property.jpg');
  });
});
