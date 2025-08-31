import { Grid, Box, CircularProgress, Typography } from '@mui/material';
import { useSearchPropertiesQuery } from '../features/properties/propertyApi';
import { useAppSelector } from '../app/hooks';
import PropertyCard from './PropertyCard';
import Pagination from './Pagination';

const PropertyList = () => {
  const filters = useAppSelector((state) => state.filters);
  
  const { data, isLoading, error } = useSearchPropertiesQuery({
    search: filters.search,
    saleType: filters.saleType || undefined,
    propertyTypes: filters.propertyTypes.length > 0 ? filters.propertyTypes : undefined,
    priceMin: filters.priceRange.min || undefined,
    priceMax: filters.priceRange.max || undefined,
    livingAreaMin: filters.livingAreaRange.min || undefined,
    livingAreaMax: filters.livingAreaRange.max || undefined,
    roomsMin: filters.roomsRange.min || undefined,
    roomsMax: filters.roomsRange.max || undefined,
    city: filters.city || undefined,
    radius: filters.radius || undefined,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    page: filters.page,
    perPage: filters.perPage,
  });

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={4}>
        <Typography color="error">
          Error loading properties. Please try again later.
        </Typography>
      </Box>
    );
  }

  if (!data?.items.length) {
    return (
      <Box p={4}>
        <Typography>No properties found matching your criteria.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Grid container spacing={3}>
        {data.items.map((property) => (
          <Grid item key={property.id} xs={12} sm={6} md={4}>
            <PropertyCard property={property} />
          </Grid>
        ))}
      </Grid>
      
      <Box mt={4}>
        <Pagination
          page={filters.page}
          perPage={filters.perPage}
          total={data.total}
        />
      </Box>
    </Box>
  );
};

export default PropertyList;
