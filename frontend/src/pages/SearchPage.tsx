import { Container, Grid, Box } from '@mui/material';
import SearchBar from '../components/SearchBar';
import FiltersPanel from '../components/FiltersPanel';
import PropertyList from '../components/PropertyList';
import ResultsHeader from '../components/ResultsHeader';

const SearchPage = () => {
  return (
    <Container maxWidth="xl">
      <Box py={3}>
        <Grid container spacing={3}>
          {/* Search Bar */}
          <Grid item xs={12}>
            <SearchBar />
          </Grid>

          {/* Filters Panel */}
          <Grid item xs={12} md={3}>
            <FiltersPanel />
          </Grid>

          {/* Results Section */}
          <Grid item xs={12} md={9}>
            <ResultsHeader />
            <PropertyList />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default SearchPage;
