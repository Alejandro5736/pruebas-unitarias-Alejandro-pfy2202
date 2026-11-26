import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { gql, useQuery } from '@apollo/client';

export const GET_TRAVEL_DETAILS = gql`
  query GetTravelDetails($destinationId: ID!) {
    travelDetails(destinationId: $destinationId) {
      flights {
        id
        airline
        date
        price
      }
      hotels {
        id
        name
        availableRooms
        pricePerNight
      }
    }
  }
`;

function TravelDetail() {
  const { id } = useParams();

  const { loading, error, data } = useQuery(GET_TRAVEL_DETAILS, {
    variables: { destinationId: id },
  });

  if (loading) {
    return <p>Cargando vuelos y hoteles...</p>;
  }

  if (error) {
    return <p>Error al obtener detalles del viaje: {error.message}</p>;
  }

  const flights = data?.travelDetails?.flights || [];
  const hotels = data?.travelDetails?.hotels || [];

  return (
    <section>
      <Link to="/">← Volver a destinos</Link>
      <h2>Opciones de Viaje para: {id}</h2>

      <div className="travel-details-grid">
        <div>
          <h3>Vuelos Disponibles</h3>
          {flights.length === 0 ? (
            <p>No hay vuelos disponibles.</p>
          ) : (
            <ul>
              {flights.map((flight) => (
                <li key={flight.id}>
                  <strong>Aerolínea:</strong> {flight.airline} |{' '}
                  <strong>Fecha:</strong> {flight.date} |{' '}
                  <strong>Precio:</strong> ${flight.price}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>Hoteles Disponibles</h3>
          {hotels.length === 0 ? (
            <p>No hay hoteles disponibles.</p>
          ) : (
            <ul>
              {hotels.map((hotel) => (
                <li key={hotel.id}>
                  <strong>Hotel:</strong> {hotel.name} |{' '}
                  <strong>Habitaciones libres:</strong> {hotel.availableRooms} |{' '}
                  <strong>Precio por noche:</strong> ${hotel.pricePerNight}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default TravelDetail;