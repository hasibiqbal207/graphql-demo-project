#!/usr/bin/env node

/**
 * GraphQL Server Test Script (Node.js version)
 * Tests the GraphQL server functionality with various queries
 */

const BASE_URL = 'http://localhost:4001/graphql';

async function graphqlQuery(query, variables = {}) {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.errors) {
      throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`);
    }

    return data.data;
  } catch (error) {
    console.error('❌ Query failed:', error.message);
    throw error;
  }
}

async function runTests() {
  console.log('🧪 Testing GraphQL Server on', BASE_URL);
  console.log('==================================================');

  try {
    // Test 1: Count properties
    console.log('\n1. Testing properties count...');
    const countResult = await graphqlQuery(`
      query {
        propertiesAggregate {
          count
        }
      }
    `);
    console.log(`✅ Total properties: ${countResult.propertiesAggregate.count}`);

    // Test 2: Fetch basic properties
    console.log('\n2. Testing basic properties query...');
    const propertiesResult = await graphqlQuery(`
      query {
        properties(limit: 3) {
          id
          title
          price
          currency
          propertyType
          address {
            city
            country
          }
        }
      }
    `);
    
    propertiesResult.properties.forEach((property, index) => {
      console.log(`✅ Property ${index + 1}: ${property.title} - ${property.price} ${property.currency} (${property.propertyType})`);
    });

    // Test 3: Test filtering
    console.log('\n3. Testing property filtering...');
    const filteredResult = await graphqlQuery(`
      query {
        properties(
          where: { 
            propertyType: { _eq: "apartment" }
            price: { _lte: 3000000 }
          }
          limit: 2
        ) {
          title
          price
          currency
          propertyType
          address {
            city
          }
        }
      }
    `);
    
    console.log(`✅ Found ${filteredResult.properties.length} apartments under 3M SEK:`);
    filteredResult.properties.forEach(property => {
      console.log(`   - ${property.title} in ${property.address.city}: ${property.price} ${property.currency}`);
    });

    // Test 4: Test single property fetch
    if (propertiesResult.properties.length > 0) {
      console.log('\n4. Testing single property fetch...');
      const propertyId = propertiesResult.properties[0].id;
      const singlePropertyResult = await graphqlQuery(`
        query($id: ID!) {
          property(id: $id) {
            id
            title
            description
            price
            currency
            livingArea
            rooms
            bedrooms
            bathrooms
            propertyType
            saleType
            address {
              city
              region
              country
            }
            coordinates {
              lat
              lng
            }
          }
        }
      `, { id: propertyId });
      
      if (singlePropertyResult.property) {
        const prop = singlePropertyResult.property;
        console.log(`✅ Fetched property: ${prop.title}`);
        console.log(`   Price: ${prop.price} ${prop.currency}`);
        console.log(`   Size: ${prop.livingArea}m², ${prop.rooms} rooms`);
        console.log(`   Location: ${prop.address.city}, ${prop.address.country}`);
        if (prop.coordinates) {
          console.log(`   Coordinates: ${prop.coordinates.lat}, ${prop.coordinates.lng}`);
        }
      }
    }

    // Test 5: Test sorting and ordering
    console.log('\n5. Testing sorting (most expensive first)...');
    const sortedResult = await graphqlQuery(`
      query {
        properties(
          order_by: { price: desc }
          limit: 3
        ) {
          title
          price
          currency
          address {
            city
          }
        }
      }
    `);
    
    console.log('✅ Top 3 most expensive properties:');
    sortedResult.properties.forEach((property, index) => {
      console.log(`   ${index + 1}. ${property.title} - ${property.price} ${property.currency} (${property.address.city})`);
    });

    console.log('\n🎉 All tests completed successfully!');
    console.log('Your GraphQL server is working properly!');
    console.log('\n💡 Interactive testing options:');
    console.log('   - GraphQL endpoint: http://localhost:4001/graphql');
    console.log('   - Apollo Studio: https://studio.apollographql.com/sandbox/explorer');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run the tests
runTests();
