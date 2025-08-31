import { Property } from '../models/Property.js';

export const sampleProperties = [
  {
    title: "Beautiful Modern Apartment in Downtown",
    description: "Stunning 2-bedroom apartment with panoramic city views, modern amenities, and prime location.",
    address: {
      city: "Stockholm",
      region: "Stockholm County",
      country: "Sweden"
    },
    coordinates: {
      lat: 59.3293,
      lng: 18.0686
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400" }
    ],
    price: 5500000,
    currency: "SEK",
    livingArea: 85,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    propertyType: "apartment" as const,
    saleType: "buy" as const,
    listedAt: new Date("2024-01-15")
  },
  {
    title: "Charming House with Garden",
    description: "Cozy family house with private garden, perfect for families with children.",
    address: {
      city: "Göteborg",
      region: "Västra Götaland County",
      country: "Sweden"
    },
    coordinates: {
      lat: 57.7089,
      lng: 11.9746
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400" }
    ],
    price: 4200000,
    currency: "SEK",
    livingArea: 120,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    propertyType: "house" as const,
    saleType: "buy" as const,
    listedAt: new Date("2024-01-20")
  },
  {
    title: "Luxury Penthouse with Terrace",
    description: "Exclusive penthouse with private terrace and premium finishes throughout.",
    address: {
      city: "Stockholm",
      region: "Stockholm County",
      country: "Sweden"
    },
    coordinates: {
      lat: 59.3345,
      lng: 18.0632
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400" }
    ],
    price: 15000,
    currency: "SEK",
    livingArea: 140,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 2,
    propertyType: "apartment" as const,
    saleType: "rent" as const,
    listedAt: new Date("2024-01-25")
  },
  {
    title: "Commercial Office Space",
    description: "Modern office space in business district, suitable for small to medium companies.",
    address: {
      city: "Malmö",
      region: "Skåne County",
      country: "Sweden"
    },
    coordinates: {
      lat: 55.6050,
      lng: 13.0038
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400" }
    ],
    price: 25000,
    currency: "SEK",
    livingArea: 200,
    rooms: 8,
    bedrooms: 0,
    bathrooms: 2,
    propertyType: "commercial" as const,
    saleType: "rent" as const,
    listedAt: new Date("2024-01-30")
  },
  {
    title: "Building Plot with Sea View",
    description: "Prime building plot with stunning sea views, perfect for your dream home.",
    address: {
      city: "Helsingborg",
      region: "Skåne County",
      country: "Sweden"
    },
    coordinates: {
      lat: 56.0465,
      lng: 12.6945
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400" }
    ],
    price: 1800000,
    currency: "SEK",
    livingArea: 0,
    rooms: 0,
    bedrooms: 0,
    bathrooms: 0,
    propertyType: "land" as const,
    saleType: "buy" as const,
    listedAt: new Date("2024-02-01")
  },
  {
    title: "New Build Apartment Complex",
    description: "Brand new 1-bedroom apartment in modern complex with gym and parking.",
    address: {
      city: "Uppsala",
      region: "Uppsala County",
      country: "Sweden"
    },
    coordinates: {
      lat: 59.8586,
      lng: 17.6389
    },
    media: [
      { thumbUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400" }
    ],
    price: 2800000,
    currency: "SEK",
    livingArea: 45,
    rooms: 2,
    bedrooms: 1,
    bathrooms: 1,
    propertyType: "new_build" as const,
    saleType: "buy" as const,
    listedAt: new Date("2024-02-05")
  }
];

export async function seedSampleData(): Promise<void> {
  try {
    // Check if data already exists
    const existingCount = await Property.countDocuments();
    if (existingCount > 0) {
      console.log('Sample data already exists, skipping seed...');
      return;
    }

    // Insert sample data
    await Property.insertMany(sampleProperties);
    console.log('✅ Sample property data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding sample data:', error);
    throw error;
  }
}
