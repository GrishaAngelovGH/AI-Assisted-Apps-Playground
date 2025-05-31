import { render, screen, fireEvent } from '@testing-library/react';
import { test, expect, vi } from 'vitest';
import Sidebar from './Sidebar';

test('renders sidebar', () => {
  const { container } = render(<Sidebar categories={['Category 1', 'Category 2']} onCheck={() => { }} />);
  expect(container).toMatchSnapshot();
});

test('calls onCheck when a checkbox is clicked', () => {
  const onCheck = vi.fn();
  const categories = ['Category 1', 'Category 2'];
  render(<Sidebar categories={categories} onCheck={onCheck} />);

  const checkbox = screen.getByLabelText('Category 1');
  fireEvent.click(checkbox);

  expect(onCheck).toHaveBeenCalledWith('Category 1', true);
});
