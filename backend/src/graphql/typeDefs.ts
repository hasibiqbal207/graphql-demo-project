export const typeDefs = `#graphql
  enum PropertyType {
    house
    apartment
    land
    new_build
    commercial
  }

  enum SaleType {
    buy
    rent
  }

  type Address {
    city: String!
    region: String
    country: String
  }

  type Coordinates {
    lat: Float!
    lng: Float!
  }

  type Media {
    thumbUrl: String!
  }

  type Property {
    id: ID!
    title: String!
    description: String
    address: Address!
    coordinates: Coordinates
    media: [Media!]
    price: Float!
    currency: String!
    livingArea: Float!
    rooms: Int!
    bedrooms: Int
    bathrooms: Int
    propertyType: PropertyType!
    saleType: SaleType!
    listedAt: String!
  }

  type PropertiesAggregate {
    count: Int!
  }

  input StringFilter {
    _eq: String
    _ilike: String
    _in: [String!]
  }

  input FloatFilter {
    _eq: Float
    _gte: Float
    _lte: Float
    _gt: Float
    _lt: Float
  }

  input IntFilter {
    _eq: Int
    _gte: Int
    _lte: Int
    _gt: Int
    _lt: Int
  }

  input AddressFilter {
    city: StringFilter
  }

  input PropertyFilter {
    _and: [PropertyFilter!]
    _or: [PropertyFilter!]
    title: StringFilter
    saleType: StringFilter
    propertyType: StringFilter
    price: FloatFilter
    livingArea: FloatFilter
    rooms: IntFilter
    city: StringFilter
  }

  enum SortOrder {
    asc
    desc
  }

  input PropertyOrderBy {
    listedAt: SortOrder
    price: SortOrder
    livingArea: SortOrder
    rooms: SortOrder
  }

  type Query {
    properties(
      where: PropertyFilter
      order_by: PropertyOrderBy
      limit: Int
      offset: Int
    ): [Property!]!
    
    property(id: ID!): Property
    
    propertiesAggregate(where: PropertyFilter): PropertiesAggregate!
  }

  type Mutation {
    createProperty(input: PropertyInput!): Property!
    updateProperty(id: ID!, input: PropertyUpdateInput!): Property!
    deleteProperty(id: ID!): Boolean!
  }

  input AddressInput {
    city: String!
    region: String
    country: String
  }

  input CoordinatesInput {
    lat: Float!
    lng: Float!
  }

  input MediaInput {
    thumbUrl: String!
  }

  input PropertyInput {
    title: String!
    description: String
    address: AddressInput!
    coordinates: CoordinatesInput
    media: [MediaInput!]
    price: Float!
    currency: String
    livingArea: Float!
    rooms: Int!
    bedrooms: Int
    bathrooms: Int
    propertyType: PropertyType!
    saleType: SaleType!
  }

  input PropertyUpdateInput {
    title: String
    description: String
    address: AddressInput
    coordinates: CoordinatesInput
    media: [MediaInput!]
    price: Float
    currency: String
    livingArea: Float
    rooms: Int
    bedrooms: Int
    bathrooms: Int
    propertyType: PropertyType
    saleType: SaleType
  }
`;
