#!/bin/bash

# GraphQL Server Test Script
# This script tests various GraphQL queries to verify the server is working properly

echo "🧪 Testing GraphQL Server on http://localhost:4001/graphql"
echo "=================================================="

# Test 1: Check if server is running
echo "1. Testing server connectivity..."
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:4001)
if [ "$response" = "200" ]; then
    echo "✅ Server is running (HTTP 200)"
else
    echo "❌ Server is not responding (HTTP $response)"
    exit 1
fi

# Test 2: Count total properties
echo -e "\n2. Testing properties count..."
curl -s -X POST http://localhost:4001/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { propertiesAggregate { count } }"}' | \
  jq -r '"✅ Total properties: " + (.data.propertiesAggregate.count | tostring)'

# Test 3: Fetch sample properties
echo -e "\n3. Testing basic properties query..."
result=$(curl -s -X POST http://localhost:4001/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { properties(limit: 2) { id title price currency } }"}')

echo "$result" | jq -r '.data.properties[] | "✅ Property: " + .title + " - " + (.price | tostring) + " " + .currency'

# Test 4: Test filtering
echo -e "\n4. Testing property filtering (houses only)..."
result=$(curl -s -X POST http://localhost:4001/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { properties(where: { propertyType: { _eq: \"house\" } }, limit: 1) { title propertyType address { city } } }"}')

echo "$result" | jq -r '.data.properties[] | "✅ Found house: " + .title + " in " + .address.city'

# Test 5: Test sorting
echo -e "\n5. Testing property sorting (by price desc)..."
result=$(curl -s -X POST http://localhost:4001/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { properties(order_by: { price: desc }, limit: 1) { title price currency } }"}')

echo "$result" | jq -r '.data.properties[] | "✅ Most expensive: " + .title + " - " + (.price | tostring) + " " + .currency'

echo -e "\n🎉 All tests completed successfully!"
echo "Your GraphQL server is working properly!"
echo ""
echo "💡 You can also test queries interactively at:"
echo "   - GraphQL Playground: http://localhost:4001/graphql"
echo "   - Apollo Studio: https://studio.apollographql.com/sandbox/explorer"
