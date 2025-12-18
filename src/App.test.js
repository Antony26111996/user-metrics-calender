import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from './redux/store';
import App from './App';

// Helper function to render with Redux Provider
const renderWithProvider = (component) => {
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
};

describe('App Component', () => {
  test('renders calendar title', () => {
    renderWithProvider(<App />);
    const titleElement = screen.getByText(/User Metrics Calendar/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders Add Data button', () => {
    renderWithProvider(<App />);
    const addButton = screen.getByText(/\+ Add Data/i);
    expect(addButton).toBeInTheDocument();
  });

  test('renders calendar navigation buttons', () => {
    renderWithProvider(<App />);
    const todayButton = screen.getByRole('button', { name: /Today/i });
    const backButton = screen.getByRole('button', { name: /Back/i });
    const nextButton = screen.getByRole('button', { name: /Next/i });
    expect(todayButton).toBeInTheDocument();
    expect(backButton).toBeInTheDocument();
    expect(nextButton).toBeInTheDocument();
  });

  test('renders calendar view buttons', () => {
    renderWithProvider(<App />);
    const monthButton = screen.getByRole('button', { name: /^Month$/i });
    const weekButton = screen.getByRole('button', { name: /^Week$/i });
    const dayButton = screen.getByRole('button', { name: /^Day$/i });
    expect(monthButton).toBeInTheDocument();
    expect(weekButton).toBeInTheDocument();
    expect(dayButton).toBeInTheDocument();
  });

  test('renders calendar subtitle', () => {
    renderWithProvider(<App />);
    const subtitleElement = screen.getByText(/Click on any date to view user metrics/i);
    expect(subtitleElement).toBeInTheDocument();
  });
});
