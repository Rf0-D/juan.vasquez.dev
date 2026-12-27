# Cold.dev

Portafolio personal bilingüe de Juan Vásquez. El repositorio sirve la carpeta `docs/` desde la rama `main` en GitHub Pages bajo `/juan.vasquez.dev/`.

## Edición

- Para cambiar contenido, edita `src/perfil.mjs`. Mantén los pares español e inglés y la información profesional que Juan haya confirmado.
- `src/build.mjs` genera `docs/index.html` y `docs/en.html`. Cambia la plantilla o los datos de origen y regenera ambas páginas.
- El CSS y el JavaScript de `docs/` son archivos fuente. `docs/assets/` contiene los recursos que se sirven.
- Usa rutas relativas que funcionen bajo la subruta de GitHub Pages. Conserva el archivo `docs/.nojekyll`.
- Conserva la apertura y el cierre de la trayectoria al cambiar la dirección del scroll, el control manual y el modo de movimiento reducido. Cada proyecto muestra sus tecnologías y un caso independiente. Las imágenes se alternan en escritorio y van sobre el texto en móvil.

## Validación y revisión

- `npm run dev` inicia la vista local. Abre http://127.0.0.1:4173/juan.vasquez.dev/ y recarga para ver los cambios.
- `npm run check` regenera HTML y ejecuta las pruebas. No requiere paquetes externos.
- Para cambios visuales revisa ambos idiomas, escritorio y móvil. Comprueba los enlaces y los PDF cuando corresponda.
- Resume los cambios, las pruebas y los puntos que Juan pueda inspeccionar manualmente. El flujo habitual es revisar en local antes de publicar en `main`.
