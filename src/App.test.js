import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('switches the page theme between light and dark', () => {
  render(<App />);

  const pageShell = screen.getByTestId('page-shell');
  expect(pageShell).toHaveAttribute('data-theme', 'light');

  fireEvent.click(screen.getByRole('button', { name: /dark/i }));
  expect(pageShell).toHaveAttribute('data-theme', 'dark');

  fireEvent.click(screen.getByRole('button', { name: /light/i }));
  expect(pageShell).toHaveAttribute('data-theme', 'light');
});
