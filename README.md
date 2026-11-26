# Agencia de Viajes - Pruebas Unitarias en React

Proyecto desarrollado para la actividad formativa de la Semana 6 de **Desarrollo Frontend II (PFY2202)**[cite: 22, 23]. Consiste en una aplicación web de una agencia de viajes construida con React, en la cual se implementaron pruebas unitarias automatizadas utilizando **Jest**, **React Testing Library (RTL)** y **Mock Service Worker (MSW)** para garantizar la calidad, estabilidad y cobertura del código[cite: 5, 22, 23].

---

## Tecnologías Utilizadas

* **React (`^18.3.1`)**: Biblioteca principal para la construcción de la interfaz de usuario[cite: 14].
* **React Router DOM (`^6.28.0`)**: Gestión de rutas dinámicas (`/` y `/destination/:id`)[cite: 5, 14].
* **Apollo Client (`^3.11.10`) y GraphQL (`^16.9.0`)**: Consumo de consultas GraphQL para obtener detalles de vuelos y hoteles[cite: 7, 14].
* **Mock Service Worker - MSW (`^2.0.0`)**: Simulación de endpoints REST y GraphQL durante el desarrollo y pruebas[cite: 14, 23].
* **Jest y React Testing Library**: Ejecución de pruebas unitarias, simulación de interacciones en el DOM y medición de cobertura de código[cite: 14, 22, 23].

---

## Estructura del Proyecto

```text
pruebas-unitarias-react/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   │   ├── DestinationList.js
│   │   ├── DestinationList.test.js
│   │   ├── TravelDetail.js
│   │   └── TravelDetail.test.js
│   ├── mocks/
│   │   ├── browser.js
│   │   └── handlers.js
│   ├── App.js
│   ├── App.test.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md