import { render, screen } from '@testing-library/react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import RootReducer from './services/Storage/RootReducer';
import App from './App';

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
