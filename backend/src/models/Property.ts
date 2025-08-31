import mongoose, { Schema, Document } from 'mongoose';

export type PropertyType = 'house' | 'apartment' | 'land' | 'new_build' | 'commercial';
export type SaleType = 'buy' | 'rent';

export interface IAddress {
  city: string;
  region?: string;
  country?: string;
}

export interface ICoordinates {
  lat: number;
  lng: number;
}

export interface IMedia {
  thumbUrl: string;
}

export interface IProperty extends Document {
  title: string;
  description?: string;
  address: IAddress;
  coordinates?: ICoordinates;
  media?: IMedia[];
  price: number;
  currency: string;
  livingArea: number;
  rooms: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType: PropertyType;
  saleType: SaleType;
  listedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AddressSchema = new Schema<IAddress>({
  city: { type: String, required: true },
  region: { type: String },
  country: { type: String }
});

const CoordinatesSchema = new Schema<ICoordinates>({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true }
});

const MediaSchema = new Schema<IMedia>({
  thumbUrl: { type: String, required: true }
});

const PropertySchema = new Schema<IProperty>({
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  address: { type: AddressSchema, required: true },
  coordinates: { type: CoordinatesSchema },
  media: [MediaSchema],
  price: { type: Number, required: true, min: 0 },
  currency: { type: String, required: true, default: 'EUR' },
  livingArea: { type: Number, required: true, min: 0 },
  rooms: { type: Number, required: true, min: 0 },
  bedrooms: { type: Number, min: 0 },
  bathrooms: { type: Number, min: 0 },
  propertyType: { 
    type: String, 
    required: true,
    enum: ['house', 'apartment', 'land', 'new_build', 'commercial']
  },
  saleType: { 
    type: String, 
    required: true,
    enum: ['buy', 'rent']
  },
  listedAt: { type: Date, required: true, default: Date.now }
}, {
  timestamps: true
});

// Indexes for better query performance
PropertySchema.index({ 'address.city': 1 });
PropertySchema.index({ price: 1 });
PropertySchema.index({ livingArea: 1 });
PropertySchema.index({ rooms: 1 });
PropertySchema.index({ propertyType: 1 });
PropertySchema.index({ saleType: 1 });
PropertySchema.index({ listedAt: -1 });
PropertySchema.index({ title: 'text', description: 'text' });

export const Property = mongoose.model<IProperty>('Property', PropertySchema);
