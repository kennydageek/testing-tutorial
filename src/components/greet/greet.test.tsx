/* Greet should render the text hello and if a name is passed into the component, 
it should render hello followed by the name

*/

import { Greet } from './Greet';
import { render, screen } from '@testing-library/react';

it('renders correctly', () => {
  render(<Greet />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});

it('renders with a name', () => {
  render(<Greet name="John" />);
  expect(screen.getByText(/hello John/i)).toBeInTheDocument();
});
