import { http, graphql, HttpResponse, delay } from 'msw';

const destinations = [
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
  {
    id: 'cancun',
    name: 'Cancún',
    country: 'México',
    popularActivity: 'Disfrutar playas y ruinas mayas',
  },
];

const travelDetailsByDestination = {
  paris: {
    flights: [
      {
        id: 'f-paris-1',
        airline: 'Air France',
        date: '2026-06-10',
        price: 750000,
      },
    ],
    hotels: [
      {
        id: 'h-paris-1',
        name: 'Hotel Eiffel Luxury',
        availableRooms: 5,
        pricePerNight: 120000,
      },
    ],
  },
  tokio: {
    flights: [
      {
        id: 'f-tokio-1',
        airline: 'ANA All Nippon Airways',
        date: '2026-07-15',
        price: 980000,
      },
    ],
    hotels: [
      {
        id: 'h-tokio-1',
        name: 'Shinjuku Grand Hotel',
        availableRooms: 8,
        pricePerNight: 145000,
      },
    ],
  },
  cancun: {
    flights: [
      {
        id: 'f-cancun-1',
        airline: 'LATAM Airlines',
        date: '2026-05-20',
        price: 420000,
      },
    ],
    hotels: [
      {
        id: 'h-cancun-1',
        name: 'Resort Riviera Maya',
        availableRooms: 12,
        pricePerNight: 160000,
      },
    ],
  },
};

export const handlers = [
  http.get('/api/destinations', async () => {
    await delay(250);
    return HttpResponse.json(destinations, { status: 200 });
  }),

  graphql.query('GetTravelDetails', async ({ variables }) => {
    await delay(250);
    const { destinationId } = variables;
    const details = travelDetailsByDestination[destinationId] || {
      flights: [],
      hotels: [],
    };

    return HttpResponse.json({
      data: {
        travelDetails: details,
      },
    });
  }),
];