import { Property, IProperty } from '../models/Property.js';
import { Types } from 'mongoose';

interface PropertyFilter {
  _and?: PropertyFilter[];
  _or?: PropertyFilter[];
  title?: { _eq?: string; _ilike?: string; _in?: string[] };
  saleType?: { _eq?: string; _ilike?: string; _in?: string[] };
  propertyType?: { _eq?: string; _ilike?: string; _in?: string[] };
  price?: { _eq?: number; _gte?: number; _lte?: number; _gt?: number; _lt?: number };
  livingArea?: { _eq?: number; _gte?: number; _lte?: number; _gt?: number; _lt?: number };
  rooms?: { _eq?: number; _gte?: number; _lte?: number; _gt?: number; _lt?: number };
  city?: { _eq?: string; _ilike?: string; _in?: string[] };
}

interface PropertyOrderBy {
  listedAt?: 'asc' | 'desc';
  price?: 'asc' | 'desc';
  livingArea?: 'asc' | 'desc';
  rooms?: 'asc' | 'desc';
}

// Helper function to build MongoDB query from GraphQL filter
function buildMongoQuery(filter?: PropertyFilter): any {
  if (!filter) return {};
  
  const query: any = {};
  
  if (filter._and) {
    query.$and = filter._and.map(buildMongoQuery);
  }
  
  if (filter._or) {
    query.$or = filter._or.map(buildMongoQuery);
  }
  
  // Handle string filters
  const stringFields = ['title', 'saleType', 'propertyType'];
  stringFields.forEach(field => {
    const filterKey = field as keyof PropertyFilter;
    const filterValue = filter[filterKey] as any;
    if (filterValue && typeof filterValue === 'object' && !Array.isArray(filterValue)) {
      if (filterValue._eq) {
        query[field] = filterValue._eq;
      } else if (filterValue._ilike) {
        query[field] = { $regex: filterValue._ilike, $options: 'i' };
      } else if (filterValue._in) {
        query[field] = { $in: filterValue._in };
      }
    }
  });
  
  // Handle city filter separately (maps to address.city in MongoDB)
  if (filter.city) {
    const cityFilter = filter.city as any;
    if (cityFilter && typeof cityFilter === 'object' && !Array.isArray(cityFilter)) {
      if (cityFilter._eq) {
        query['address.city'] = cityFilter._eq;
      } else if (cityFilter._ilike) {
        query['address.city'] = { $regex: cityFilter._ilike, $options: 'i' };
      } else if (cityFilter._in) {
        query['address.city'] = { $in: cityFilter._in };
      }
    }
  }
  
  // Handle number filters
  const numberFields = ['price', 'livingArea', 'rooms'];
  numberFields.forEach(field => {
    const filterKey = field as keyof PropertyFilter;
    const filterValue = filter[filterKey] as any;
    if (filterValue && typeof filterValue === 'object' && !Array.isArray(filterValue)) {
      const mongoFilter: any = {};
      if (filterValue._eq !== undefined) mongoFilter.$eq = filterValue._eq;
      if (filterValue._gte !== undefined) mongoFilter.$gte = filterValue._gte;
      if (filterValue._lte !== undefined) mongoFilter.$lte = filterValue._lte;
      if (filterValue._gt !== undefined) mongoFilter.$gt = filterValue._gt;
      if (filterValue._lt !== undefined) mongoFilter.$lt = filterValue._lt;
      
      if (Object.keys(mongoFilter).length > 0) {
        query[field] = mongoFilter;
      }
    }
  });
  
  return query;
}

// Helper function to build MongoDB sort from GraphQL order_by
function buildMongoSort(orderBy?: PropertyOrderBy): any {
  if (!orderBy) return { listedAt: -1 }; // Default sort
  
  const sort: any = {};
  Object.entries(orderBy).forEach(([field, direction]) => {
    sort[field] = direction === 'asc' ? 1 : -1;
  });
  
  return sort;
}

export const resolvers = {
  Query: {
    properties: async (
      _: any,
      args: {
        where?: PropertyFilter;
        order_by?: PropertyOrderBy;
        limit?: number;
        offset?: number;
      }
    ): Promise<IProperty[]> => {
      try {
        const query = buildMongoQuery(args.where);
        const sort = buildMongoSort(args.order_by);
        
        let mongoQuery = Property.find(query).sort(sort);
        
        if (args.offset) {
          mongoQuery = mongoQuery.skip(args.offset);
        }
        
        if (args.limit) {
          mongoQuery = mongoQuery.limit(args.limit);
        }
        
        const properties = await mongoQuery.exec();
        return properties;
      } catch (error) {
        console.error('Error fetching properties:', error);
        throw new Error('Failed to fetch properties');
      }
    },

    property: async (_: any, { id }: { id: string }): Promise<IProperty | null> => {
      try {
        if (!Types.ObjectId.isValid(id)) {
          throw new Error('Invalid property ID');
        }
        
        const property = await Property.findById(id);
        return property;
      } catch (error) {
        console.error('Error fetching property:', error);
        throw new Error('Failed to fetch property');
      }
    },

    propertiesAggregate: async (
      _: any,
      args: { where?: PropertyFilter }
    ): Promise<{ count: number }> => {
      try {
        const query = buildMongoQuery(args.where);
        const count = await Property.countDocuments(query);
        return { count };
      } catch (error) {
        console.error('Error counting properties:', error);
        throw new Error('Failed to count properties');
      }
    }
  },

  Mutation: {
    createProperty: async (
      _: any,
      { input }: { input: any }
    ): Promise<IProperty> => {
      try {
        const propertyData = {
          ...input,
          currency: input.currency || 'EUR',
          listedAt: new Date()
        };
        
        const property = new Property(propertyData);
        const savedProperty = await property.save();
        return savedProperty;
      } catch (error) {
        console.error('Error creating property:', error);
        throw new Error('Failed to create property');
      }
    },

    updateProperty: async (
      _: any,
      { id, input }: { id: string; input: any }
    ): Promise<IProperty> => {
      try {
        if (!Types.ObjectId.isValid(id)) {
          throw new Error('Invalid property ID');
        }
        
        const property = await Property.findByIdAndUpdate(
          id,
          { $set: input },
          { new: true, runValidators: true }
        );
        
        if (!property) {
          throw new Error('Property not found');
        }
        
        return property;
      } catch (error) {
        console.error('Error updating property:', error);
        throw new Error('Failed to update property');
      }
    },

    deleteProperty: async (
      _: any,
      { id }: { id: string }
    ): Promise<boolean> => {
      try {
        if (!Types.ObjectId.isValid(id)) {
          throw new Error('Invalid property ID');
        }
        
        const result = await Property.findByIdAndDelete(id);
        return !!result;
      } catch (error) {
        console.error('Error deleting property:', error);
        throw new Error('Failed to delete property');
      }
    }
  },

  Property: {
    id: (property: IProperty): string => property._id.toString(),
    listedAt: (property: IProperty): string => property.listedAt.toISOString()
  }
};
