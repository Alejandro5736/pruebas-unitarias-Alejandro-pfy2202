import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import TravelDetail from './TravelDetail';

jest.mock('@apollo/client', () => ({
  gql: (query) => query,
  useQuery: jest.fn(),
}));

const renderDetail = (path = '/destination/paris') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/destination/:id" element={<TravelDetail />} />
      </Routes>
    </MemoryRouter>
  );

describe('Pruebas unitarias para TravelDetail (GraphQL)', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('muestra estado de carga mientras se consulta GraphQL', () => {
    useQuery.mockReturnValue({
      loading: true,
      error: null,
      data: undefined,
    });

    renderDetail();

    expect(screen.getByText(/cargando vuelos y hoteles/i)).toBeInTheDocument();
  });

  test('renderiza vuelos y hoteles disponibles del destino', () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        travelDetails: {
          flights: [
            {
              id: 'f1',
              airline: 'Air France',
              date: '2026-06-10',
              price: 750000,
            },
          ],
          hotels: [
            {
              id: 'h1',
              name: 'Hotel Eiffel Luxury',
              availableRooms: 5,
              pricePerNight: 120000,
            },
          ],
        },
      },
    });

    renderDetail();

    expect(screen.getByText(/Opciones de Viaje para: paris/i)).toBeInTheDocument();
    expect(screen.getByText(/Air France/i)).toBeInTheDocument();
    expect(screen.getByText(/Hotel Eiffel Luxury/i)).toBeInTheDocument();
  });

  test('muestra mensajes cuando no hay vuelos ni hoteles disponibles', () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        travelDetails: {
          flights: [],
          hotels: [],
        },
      },
    });

    renderDetail();

    expect(screen.getByText(/no hay vuelos disponibles/i)).toBeInTheDocument();
    expect(screen.getByText(/no hay hoteles disponibles/i)).toBeInTheDocument();
  });

  test('muestra mensaje de error cuando falla la consulta GraphQL', () => {
    useQuery.mockReturnValue({
      loading: false,
      error: new Error('Error de red en GraphQL'),
      data: undefined,
    });

    renderDetail();

    expect(
      screen.getByText(/error al obtener detalles del viaje/i)
    ).toBeInTheDocument();
  });
});