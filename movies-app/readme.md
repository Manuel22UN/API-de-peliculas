# Movies App

Aplicación web desarrollada en **JavaScript Vanilla** que consume una API REST pública para mostrar un catálogo de películas con una interfaz oscura inspirada en plataformas de streaming y paginación dinámica. La API usada en este trabajo se encuentra aquí: https://devsapihub.com/docs/api-movies.


## Estructura del proyecto

```text
movies-app/
├── index.html                        -- Estructura HTML principal
├── README.md                         -- Documentación del proyecto
└── src/
    ├── css/
    │   └── styles.css                -- Estilos globales, grid responsivo y paginación
    └── js/
        ├── app.js                    -- Lógica principal y estado de paginación
        ├── services/
        │   └── movieService.js       -- Consumo de la API mediante fetch() y async/await
        └── components/
            ├── movieCard.js          -- Componente reutilizable de tarjeta de película
            └── pagination.js         -- Componente reutilizable de paginación
```
## Instrucciones de uso
Para oder ver la pagina de peliculas, haga una copia en su dispositivo del repositorio de github: https://github.com/Manuel22UN/API-de-peliculas, abra el proyecto en VS code, seleccione el archivo index.html, oprima el click derecho sobre el archivo y seleccione la opcion "Abrir en el explorador integrado" y ya podra ver la pagina localmente, esto sedebe hacer en VS code.

## API usada - API de peliculas
La API de peliculas fue usada en este trabajo y se encuentra aquí: https://devsapihub.com/docs/api-movies.
