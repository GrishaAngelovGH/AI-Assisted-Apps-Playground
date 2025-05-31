import { render } from '@testing-library/react';
import Layout from './Layout';

test('renders Layout component correctly', () => {
  const { asFragment } = render(
    <Layout
      left={<div>Left Column</div>}
      right={<div>Right Column</div>}
    />
  );
  expect(asFragment()).toMatchSnapshot();
});
