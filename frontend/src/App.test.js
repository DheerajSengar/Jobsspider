import { render, screen, fireEvent } from '@testing-library/react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import RootReducer from './services/Storage/RootReducer';
import App from './App';
import MyJobsPage from './pages/jobs/MyJobsPage';
import AICopilotPage from './pages/ai/AICopilotPage';
import FirstFilterComponent from './userinterface/filterpage/FilterFirstComponent';

test('renders JobsSpider home page', () => {
  const store = createStore(RootReducer);
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  const brandElements = screen.getAllByText(/Jobs/i);
  expect(brandElements.length).toBeGreaterThan(0);
});

test('MyJobsPage prompts unauthenticated users to sign in', () => {
  const store = createStore(() => ({ user: null }));
  render(
    <Provider store={store}>
      <MemoryRouter>
        <MyJobsPage />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByText(/Sign in to view your applied and saved jobs/i)).toBeInTheDocument();
});

test('FilterFirstComponent Clear all resets exp and time', () => {
  const setExp = jest.fn();
  const setTime = jest.fn();
  render(<FirstFilterComponent exp={3} setExp={setExp} time="7" setTime={setTime} />);
  fireEvent.click(screen.getByRole('button', { name: /Clear all/i }));
  expect(setExp).toHaveBeenCalledWith('');
  expect(setTime).toHaveBeenCalledWith('0');
});

test('AICopilotPage renders resume input and AI tabs', () => {
  const store = createStore(() => ({ user: null }));
  render(
    <Provider store={store}>
      <MemoryRouter>
        <AICopilotPage />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByText(/AI Career Copilot/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Run AI Analysis/i })).toBeInTheDocument();
});
