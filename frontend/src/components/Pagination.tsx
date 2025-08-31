import { Pagination as MuiPagination, Box, FormControl, Select, MenuItem } from '@mui/material';
import { useAppDispatch } from '../app/hooks';
import { setPage, setPerPage } from '../features/filters/filtersSlice';

interface PaginationProps {
  page: number;
  perPage: number;
  total: number;
}

const Pagination = ({ page, perPage, total }: PaginationProps) => {
  const dispatch = useAppDispatch();
  const totalPages = Math.ceil(total / perPage);

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(_, value) => dispatch(setPage(value))}
        color="primary"
        showFirstButton
        showLastButton
      />

      <FormControl size="small" sx={{ minWidth: 120 }}>
        <Select
          value={perPage}
          onChange={(e) => dispatch(setPerPage(Number(e.target.value)))}
        >
          <MenuItem value={12}>12 per page</MenuItem>
          <MenuItem value={24}>24 per page</MenuItem>
          <MenuItem value={48}>48 per page</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default Pagination;
