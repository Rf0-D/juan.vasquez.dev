# Cold.dev · Juan Vásquez

Portafolio bilingüe construido con Astro y TypeScript. El sitio se genera como HTML estático para [GitHub Pages](https://rf0-d.github.io/juan.vasquez.dev/). Los controles de navegación, trayectoria, filtros y casos de estudio se ejecutan en el navegador.

## Desarrollo local

Usa Node.js 24 y npm. Abre una terminal en la carpeta que contiene `package.json`.

```sh
npm ci
npm run dev
```

- [Español](http://localhost:4321/juan.vasquez.dev/)
- [English](http://localhost:4321/juan.vasquez.dev/en/)

Astro actualiza la vista mientras editas. Detén el servidor con Ctrl+C. Si el puerto está ocupado, usa la dirección que indique la terminal.

### Validar la versión de producción

```sh
npm run check
npm run preview
```

`npm run check` revisa los tipos, genera `dist/` y ejecuta las pruebas. `npm run preview` sirve esa compilación. Para ejecutar solo las pruebas, usa `npm test` después de compilar.

## Primera publicación en GitHub Pages

1. En [Settings → Pages](https://github.com/Rf0-D/juan.vasquez.dev/settings/pages), selecciona **GitHub Actions** en **Build and deployment → Source**. Si ya habías elegido una rama y `/docs`, cambia ese ajuste. El flujo está incluido en `.github/workflows/deploy.yml`.
2. Revisa en la vista local el correo profesional, los datos de los dos CV y las fichas de los proyectos. Esos contenidos estarán visibles en Internet.
3. Si descargaste el ZIP de Astro para el repositorio vacío, extrae toda la carpeta, incluido `.git`. Ejecuta los comandos desde la raíz del proyecto. `git remote -v` debe mostrar `https://github.com/Rf0-D/juan.vasquez.dev.git` y `git branch --show-current` debe mostrar `main`.

```sh
git remote -v
git branch --show-current
git status
npm run check
git add .
git diff --cached --stat
git commit -m "feat: publicar portafolio con Astro y GitHub Pages"
git push -u origin main
```

4. Revisa [Actions](https://github.com/Rf0-D/juan.vasquez.dev/actions/workflows/deploy.yml). Cuando terminen `build` y `deploy`, abre [el portafolio](https://rf0-d.github.io/juan.vasquez.dev/). Si el primer push ocurrió antes de activar Pages, elige **Run workflow** en `main` para repetirlo.

### Si ya tienes un clon con historial

Conserva la carpeta `.git` de tu clon. Trabaja sobre una rama nueva. Copia los archivos de Astro, incluidos `.github/`, `.nvmrc` y los archivos de configuración, sin trasladar el `.git` del ZIP. Si vienes de la versión anterior, comprueba los cambios locales de `docs/`, `src/build.mjs`, `src/preview.mjs`, `src/icons.mjs` y `src/perfil.mjs` antes de retirar esos archivos. Las rutas que los sustituyen se indican más abajo. Revisa el resultado antes de integrar la rama.

Si el ZIP perdió la carpeta oculta `.git` y lo extrajiste en una carpeta independiente, inicializa el proyecto con `git init -b main` y añade el remoto con `git remote add origin https://github.com/Rf0-D/juan.vasquez.dev.git`. Si Git rechaza el push porque el remoto ya tiene trabajo, clona ese historial y aplica la migración sobre el clon.

## Publicaciones posteriores

- En una pull request hacia `main` se comprueban los tipos, se compila el sitio y se ejecutan las pruebas.
- Un push a `main` o la ejecución manual en `main` publica el contenido de `dist/` cuando pasan las comprobaciones.
- GitHub obtiene la versión de Node de `.nvmrc` y las dependencias de `package-lock.json`. El flujo usa los permisos de GitHub Pages del propio repositorio.
- `dist/`, `.astro/` y `node_modules/` permanecen fuera de Git.

## Editar con Codex

| Objetivo | Archivo |
| --- | --- |
| Perfil, experiencia, formación, proyectos y tecnologías | `src/data/perfil.ts` |
| Portada y enlaces del CV | `src/components/Hero.astro` y `ProfileLinks.astro` |
| Trayectoria y comportamiento al desplazarse | `src/components/Timeline.astro` y `src/scripts/timeline.js` |
| Fichas y diálogos | `src/components/Projects.astro`, `Technologies.astro` y `CaseStudy.astro` |
| Menú, filtros, idioma y contacto | `src/components/Header.astro` y `src/scripts/app.js` |
| Estructura común | `src/layouts/Portfolio.astro` |
| Páginas de entrada | `src/pages/index.astro` y `src/pages/en.astro` |
| Rutas e idiomas | `src/site.ts` y `astro.config.mjs` |
| Tipografías, colores, diseño y recursos | `public/style.css` y `public/assets/` |

Cada par de textos contiene primero el español y después el inglés. Para actualizar las tecnologías de un proyecto, edita `tools`. Si ya tienes confirmada la lista específica de una ficha con el rótulo de empresa, elimina su campo `scope`. El listado y el diálogo se actualizan juntos.

Una forma de trabajar es crear una rama con `git switch -c mejora/proyectos` y pedirle a Codex que haga un cambio concreto en los dos idiomas. Revisa el resultado con `npm run dev`, comprueba `git diff` y ejecuta `npm run check`. Al integrar los cambios en `main`, GitHub actualizará la presentación.

### Regenerar los currículums

Los dos PDF ya están en `public/assets/`. Puedes sustituirlos directamente o usar el generador opcional con Python 3 y Node.js 24.

```sh
python -m pip install reportlab fonttools
python src/cv.py
```

Revisa ambos PDF antes de confirmar los archivos nuevos. La compilación de Astro conserva los dos PDF existentes.

[Guía oficial de Astro para GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
