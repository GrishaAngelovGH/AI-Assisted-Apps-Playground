import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Products from './Products';

// Mock the useProducts hook
vi.mock('../hooks/useProducts', () => ({
  useProducts: () => ({
    'Category 1': [
      { name: 'Product 1', price: 10 },
      { name: 'Product 2', price: 20 },
    ],
    'Category 2': [
      { name: 'Product 3', price: 30 },
    ],
  }),
}));

describe('Products', () => {
  it('renders only products from the selected category', () => {
    render(<Products selectedCategories={['Category 1']} />);
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.queryByText('Product 3')).not.toBeInTheDocument();
  });

  it('renders products from multiple selected categories', () => {
    render(<Products selectedCategories={['Category 1', 'Category 2']} />);
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.getByText('Product 3')).toBeInTheDocument();
  });

  it('renders no products if a selected category has no products', () => {
    render(<Products selectedCategories={['Category 3']} />);
    expect(screen.queryByText('Product 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
    expect(screen.queryByText('Product 3')).not.toBeInTheDocument();
  });
});
