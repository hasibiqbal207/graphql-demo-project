import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from '../../features/filters/filtersSlice';
import SearchBar from '../../components/SearchBar';

const createTestStore = () =>
  configureStore({
    reducer: {
      filters: filtersReducer,
    },
  });

describe('SearchBar', () => {
  it('updates search term after debounce delay', async () => {
    vi.useFakeTimers();
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Search properties...');
    fireEvent.change(input, { target: { value: 'test search' } });

    // Fast-forward debounce timer
    vi.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(store.getState().filters.search).toBe('test search');
    });

    vi.useRealTimers();
  });

  it('updates search immediately on form submission', () => {
    const store = createTestStore();
    
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = screen.getByPlaceholderText('Search properties...');
    const form = input.closest('form');
    
    fireEvent.change(input, { target: { value: 'instant search' } });
    fireEvent.submit(form!);

    expect(store.getState().filters.search).toBe('instant search');
  });
});
