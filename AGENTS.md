# Cold.dev

Portafolio de Juan Vásquez con Astro estático, TypeScript y npm. El sitio vive en `/juan.vasquez.dev/`, con la versión inglesa en `/juan.vasquez.dev/en/`.

## Edición

- Usa Node 24. Instala las dependencias con `npm ci` en un clon nuevo.
- Mantén el contenido del perfil en `src/data/perfil.ts` y las traducciones sincronizadas. Conserva los datos profesionales confirmados por Juan.
- Usa las páginas de `src/pages/`, el layout compartido y los componentes de `src/components/`. Para los recursos de `public/assets/` usa `asset()` de `src/site.ts`.
- Mantén los filtros, el cambio de idioma, la interacción bidireccional de Trayectoria y la opción de movimiento reducido. Cada proyecto debe mostrar su caso y sus tecnologías. Comprueba el orden alternado en escritorio y la columna única en móvil.
- `src/scripts/` contiene las interacciones del navegador. La presentación y el contenido se generan con Astro.
- Los CV se mantienen en `public/assets/`. La regeneración con `src/cv.py` es independiente de la compilación.

## Revisión y entrega

- Para revisar cambios, ejecuta `npm run dev` y abre la ruta de la terminal con la base del repositorio. Prueba ambos idiomas.
- Ejecuta `npm run check` para verificar tipos, compilar y ejecutar las pruebas. `npm run preview` permite revisar la compilación final.
- El flujo habitual de Juan es revisar manualmente los cambios en una rama antes de integrarlos. Resume lo cambiado, los resultados y los puntos pendientes.
- `.github/workflows/deploy.yml` valida pull requests y publica desde `main`. GitHub Actions construye `dist/`. Mantén fuera de Git los artefactos generados, las dependencias locales y los secretos.
