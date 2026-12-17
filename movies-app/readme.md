# Movies App

Aplicación web desarrollada en **JavaScript Vanilla** que consume una API REST pública para mostrar un catálogo de películas con una interfaz oscura inspirada en plataformas de streaming y paginación dinámica.

## Estructura del proyecto

```text
movies-app/
├── index.html                        # Estructura HTML principal
├── README.md                         # Documentación del proyecto
└── src/
    ├── css/
    │   └── styles.css                # Estilos globales, grid responsivo y paginación
    └── js/
        ├── app.js                    # Lógica principal y estado de paginación
        ├── services/
        │   └── movieService.js       # Consumo de la API mediante fetch() y async/await
        └── components/
            ├── movieCard.js          # Componente reutilizable de tarjeta de película
            └── pagination.js         # Componente reutilizable de paginación