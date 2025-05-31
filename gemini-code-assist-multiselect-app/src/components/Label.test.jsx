import { render } from '@testing-library/react';
import Label from './Label';

test('renders Label component correctly', () => {
  const { asFragment } = render(<Label>Test Label</Label>);
  expect(asFragment()).toMatchSnapshot();
});
