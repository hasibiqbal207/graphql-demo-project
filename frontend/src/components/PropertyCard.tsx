import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import { Property } from '../types/property';
import HomeIcon from '@mui/icons-material/Home';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import BedIcon from '@mui/icons-material/Bed';

interface PropertyCardProps {
  property: Property;
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
};

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={property.media?.[0]?.thumbUrl || '/placeholder-property.jpg'}
        alt={property.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="h2" noWrap>
          {property.title}
        </Typography>

        <Stack direction="row" spacing={1} mb={2}>
          <Chip
            size="small"
            label={property.saleType === 'buy' ? 'For Sale' : 'For Rent'}
            color="primary"
          />
          <Chip
            size="small"
            label={property.propertyType.replace('_', ' ')}
            variant="outlined"
          />
        </Stack>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
          <Typography variant="body2" color="text.secondary">
            {property.address.city}
            {property.address.region && `, ${property.address.region}`}
          </Typography>
        </Box>

        <Typography variant="h6" color="primary" gutterBottom>
          {formatPrice(property.price)}
          {property.saleType === 'rent' && '/month'}
        </Typography>

        <Stack direction="row" spacing={2} mt={2}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SquareFootIcon fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="body2">{property.livingArea} m²</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <HomeIcon fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="body2">{property.rooms} rooms</Typography>
          </Box>

          {property.bedrooms && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <BedIcon fontSize="small" sx={{ mr: 0.5 }} />
              <Typography variant="body2">{property.bedrooms} beds</Typography>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
