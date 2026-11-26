import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('@apollo/client', () => ({
  gql: (query) => query,
  useQuery: jest.fn(() => ({
    loading: false,
    error: null,
    data: null,
  })),
}));

describe('Pruebas generales en App', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              id: 'paris',
              name: 'París',
              country: 'Francia',
              popularActivity: 'Visitar la Torre Eiffel y museos',
            },
          ]),
      })
    );
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('renderiza el encabezado y la lista de destinos en la ruta principal', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/agencia de viajes/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /inicio/i })).toBeInTheDocument();
    expect(await screen.findByText(/destinos disponibles/i)).toBeInTheDocument();
    expect(await screen.findByText(/París/i)).toBeInTheDocument();
  });
});