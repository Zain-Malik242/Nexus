import { fireEvent, render, screen } from '@testing-library/react';
jest.mock('./components/GalaxyScene', () => () => <div data-testid="galaxy-scene" />);
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  localStorage.clear();
});

test('renders the overview route and links to all pages', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /nexus pages/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /galaxy explorer/i })).toHaveAttribute('href', '/galaxy-explorer');
  expect(screen.getByRole('link', { name: /settings & profile/i })).toHaveAttribute('href', '/settings');
});

test('navigates to a selected page and supports browser history', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /mission center/i }));
  expect(window.location.pathname).toBe('/missions');
  expect(screen.getByRole('heading', { name: /mission center/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /back/i }));
  expect(window.location.pathname).toBe('/');
});
