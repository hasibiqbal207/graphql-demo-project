import {
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  TextField,
  Box,
  Button,
  Chip,
  Stack,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setSaleType,
  setPropertyTypes,
  setPriceRange,
  setLivingAreaRange,
  setRoomsRange,
  setCity,
  setRadius,
  resetFilters,
} from '../features/filters/filtersSlice';
import { PropertyType, SaleType } from '../types/property';

const propertyTypes: PropertyType[] = ['house', 'apartment', 'land', 'commercial', 'new_build'];

const FiltersPanel = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);

  const handlePriceChange = (event: Event, newValue: number | number[]) => {
    if (Array.isArray(newValue)) {
      dispatch(setPriceRange({ min: newValue[0], max: newValue[1] }));
    }
  };

  const handleAreaChange = (event: Event, newValue: number | number[]) => {
    if (Array.isArray(newValue)) {
      dispatch(setLivingAreaRange({ min: newValue[0], max: newValue[1] }));
    }
  };

  const handleRoomsChange = (event: Event, newValue: number | number[]) => {
    if (Array.isArray(newValue)) {
      dispatch(setRoomsRange({ min: newValue[0], max: newValue[1] }));
    }
  };

  const handlePropertyTypeToggle = (type: PropertyType) => {
    const currentTypes = filters.propertyTypes;
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    dispatch(setPropertyTypes(newTypes));
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>

      {/* Sale Type */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Sale Type</InputLabel>
        <Select
          value={filters.saleType || ''}
          onChange={(e) => dispatch(setSaleType(e.target.value as SaleType))}
          label="Sale Type"
        >
          <MenuItem value="">Any</MenuItem>
          <MenuItem value="buy">Buy</MenuItem>
          <MenuItem value="rent">Rent</MenuItem>
        </Select>
      </FormControl>

      {/* Property Types */}
      <Box sx={{ mt: 2 }}>
        <Typography gutterBottom>Property Types</Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
          {propertyTypes.map((type) => (
            <Chip
              key={type}
              label={type.replace('_', ' ')}
              onClick={() => handlePropertyTypeToggle(type)}
              color={filters.propertyTypes.includes(type) ? 'primary' : 'default'}
            />
          ))}
        </Stack>
      </Box>

      {/* Price Range */}
      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Price Range (€)</Typography>
        <Slider
          value={[filters.priceRange.min || 0, filters.priceRange.max || 1000000]}
          onChange={handlePriceChange}
          valueLabelDisplay="auto"
          min={0}
          max={1000000}
          step={10000}
        />
      </Box>

      {/* Living Area */}
      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Living Area (m²)</Typography>
        <Slider
          value={[filters.livingAreaRange.min || 0, filters.livingAreaRange.max || 500]}
          onChange={handleAreaChange}
          valueLabelDisplay="auto"
          min={0}
          max={500}
          step={10}
        />
      </Box>

      {/* Rooms */}
      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Rooms</Typography>
        <Slider
          value={[filters.roomsRange.min || 1, filters.roomsRange.max || 10]}
          onChange={handleRoomsChange}
          valueLabelDisplay="auto"
          min={1}
          max={10}
          step={1}
        />
      </Box>

      {/* City and Radius */}
      <FormControl fullWidth margin="normal">
        <TextField
          label="City"
          value={filters.city}
          onChange={(e) => dispatch(setCity(e.target.value))}
        />
      </FormControl>

      <FormControl fullWidth margin="normal">
        <TextField
          label="Radius (km)"
          type="number"
          value={filters.radius || ''}
          onChange={(e) => dispatch(setRadius(Number(e.target.value) || null))}
          inputProps={{ min: 0, max: 100 }}
        />
      </FormControl>

      {/* Reset Button */}
      <Button
        variant="outlined"
        color="secondary"
        fullWidth
        onClick={() => dispatch(resetFilters())}
        sx={{ mt: 2 }}
      >
        Reset Filters
      </Button>
    </Paper>
  );
};

export default FiltersPanel;
