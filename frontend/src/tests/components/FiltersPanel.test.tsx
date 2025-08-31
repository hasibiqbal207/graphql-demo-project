import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from '../../features/filters/filtersSlice';
import FiltersPanel from '../../components/FiltersPanel';

const createTestStore = () =>
  configureStore({
    reducer: {
      filters: filtersReducer,
    },
  });

describe('FiltersPanel', () => {
  it('updates sale type when selected', () => {
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <FiltersPanel />
      </Provider>
    );

    const saleTypeSelect = screen.getByLabelText('Sale Type');
    fireEvent.mouseDown(saleTypeSelect);
    
    const buyOption = screen.getByText('Buy');
    fireEvent.click(buyOption);

    expect(store.getState().filters.saleType).toBe('buy');
  });

  it('toggles property type when clicked', () => {
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <FiltersPanel />
      </Provider>
    );

    const apartmentChip = screen.getByText('apartment');
    fireEvent.click(apartmentChip);

    expect(store.getState().filters.propertyTypes).toContain('apartment');

    // Click again to remove
    fireEvent.click(apartmentChip);
    expect(store.getState().filters.propertyTypes).not.toContain('apartment');
  });

  it('updates city and radius filters', () => {
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <FiltersPanel />
      </Provider>
    );

    const cityInput = screen.getByLabelText('City');
    fireEvent.change(cityInput, { target: { value: 'Berlin' } });

    const radiusInput = screen.getByLabelText('Radius (km)');
    fireEvent.change(radiusInput, { target: { value: '10' } });

    expect(store.getState().filters.city).toBe('Berlin');
    expect(store.getState().filters.radius).toBe(10);
  });

  it('resets all filters when reset button is clicked', () => {
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <FiltersPanel />
      </Provider>
    );

    // Set some filters first
    const cityInput = screen.getByLabelText('City');
    fireEvent.change(cityInput, { target: { value: 'Berlin' } });

    const resetButton = screen.getByText('Reset Filters');
    fireEvent.click(resetButton);

    const state = store.getState().filters;
    expect(state.city).toBe('');
    expect(state.propertyTypes).toHaveLength(0);
    expect(state.saleType).toBeNull();
  });
});
