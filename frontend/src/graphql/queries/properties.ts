import { gql } from 'graphql-request';

export const SEARCH_PROPERTIES = gql`
  query SearchProperties(
    $search: String
    $saleType: String
    $propertyTypes: [String!]
    $priceMin: Float
    $priceMax: Float
    $livingAreaMin: Float
    $livingAreaMax: Float
    $roomsMin: Int
    $roomsMax: Int
    $city: String
    $radius: Float
    $sortBy: String
    $sortOrder: String
    $page: Int!
    $perPage: Int!
  ) {
    properties(
      where: {
        _and: [
          { title: { _ilike: $search } }
          { saleType: { _eq: $saleType } }
          { propertyType: { _in: $propertyTypes } }
          { price: { _gte: $priceMin, _lte: $priceMax } }
          { livingArea: { _gte: $livingAreaMin, _lte: $livingAreaMax } }
          { rooms: { _gte: $roomsMin, _lte: $roomsMax } }
          { "address.city": { _ilike: $city } }
        ]
      }
      order_by: { $sortBy: $sortOrder }
      limit: $perPage
      offset: $page
    ) {
      id
      title
      description
      address {
        city
        region
        country
      }
      coordinates {
        lat
        lng
      }
      media {
        thumbUrl
      }
      price
      currency
      livingArea
      rooms
      bedrooms
      bathrooms
      propertyType
      saleType
      listedAt
    }
    propertiesAggregate {
      count
    }
  }
`;

export const GET_PROPERTY = gql`
  query GetProperty($id: ID!) {
    property(id: $id) {
      id
      title
      description
      address {
        city
        region
        country
      }
      coordinates {
        lat
        lng
      }
      media {
        thumbUrl
      }
      price
      currency
      livingArea
      rooms
      bedrooms
      bathrooms
      propertyType
      saleType
      listedAt
    }
  }
`;
