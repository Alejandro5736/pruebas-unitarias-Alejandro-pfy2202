import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function DestinationList() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/destinations');
        if (!response.ok) {
          throw new Error('Error al obtener los destinos');
        }
        const data = await response.json();
        if (isMounted) {
          setDestinations(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Error al cargar los destinos');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDestinations();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p>Cargando destinos turísticos...</p>;
  }

  if (error) {
    return <p>Error al cargar destinos: {error}</p>;
  }

  return (
    <section>
      <h2>Destinos Disponibles</h2>
      <div className="destinations-grid">
        {destinations.map((dest) => (
          <article key={dest.id} className="destination-card">
            <h3>
              {dest.name} ({dest.country})
            </h3>
            <p>
              <strong>Actividad popular:</strong> {dest.popularActivity}
            </p>
            <Link to={`/destination/${dest.id}`}>Ver Vuelos y Hoteles</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DestinationList;