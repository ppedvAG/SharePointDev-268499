import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the main component and update button', () => {
  render(<App />);

  expect(screen.getByText('Main Komponente')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /update items/i })).toBeInTheDocument();
});
