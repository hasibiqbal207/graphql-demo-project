import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Typography,
  SelectChangeEvent,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setSort } from '../features/filters/filtersSlice';
import { useSearchPropertiesQuery } from '../features/properties/propertyApi';

const ResultsHeader = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const { data } = useSearchPropertiesQuery({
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

  const handleSortChange = (event: SelectChangeEvent<string>) => {
    const [sortBy, sortOrder] = event.target.value.split('-');
    dispatch(
      setSort({
        sortBy: sortBy as 'listedAt' | 'price' | 'livingArea',
        sortOrder: sortOrder as 'asc' | 'desc',
      })
    );
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
      }}
    >
      <Typography variant="h6" component="h2">
        {data?.total || 0} Properties Found
      </Typography>

      <FormControl size="small" sx={{ minWidth: 200 }}>
        <Select
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={handleSortChange}
        >
          <MenuItem value="listedAt-desc">Newest First</MenuItem>
          <MenuItem value="price-asc">Price: Low to High</MenuItem>
          <MenuItem value="price-desc">Price: High to Low</MenuItem>
          <MenuItem value="livingArea-asc">Area: Small to Large</MenuItem>
          <MenuItem value="livingArea-desc">Area: Large to Small</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default ResultsHeader;
