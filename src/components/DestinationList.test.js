import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DestinationList from './DestinationList';

describe('Pruebas unitarias para DestinationList (REST)', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test('muestra el estado de carga y luego renderiza los destinos obtenidos vía REST', async () => {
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
            {
              id: 'tokio',
              name: 'Tokio',
              country: 'Japón',
              popularActivity: 'Explorar templos y gastronomía local',
            },
          ]),
      })
    );

    render(
      <MemoryRouter>
        <DestinationList />
      </MemoryRouter>
    );

    expect(screen.getByText(/cargando destinos turísticos/i)).toBeInTheDocument();
    expect(await screen.findByText(/París \(Francia\)/i)).toBeInTheDocument();
    expect(await screen.findByText(/Tokio \(Japón\)/i)).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/api/destinations');
  });

  test('muestra mensaje de error cuando falla la petición REST', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('Fallo de red')));

    render(
      <MemoryRouter>
        <DestinationList />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/error al cargar destinos/i)
    ).toBeInTheDocument();
  });
});