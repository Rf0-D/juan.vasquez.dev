# Juan Vásquez · Cold.dev

Portafolio bilingüe con trayectoria profesional, seis casos de estudio y CV en español e inglés. Preparado para [GitHub Pages](https://rf0-d.github.io/juan.vasquez.dev/).

## Ver el portafolio

Para una revisión rápida, abre `docs/index.html` en el navegador. Para trabajar con Codex, abre la carpeta donde están `package.json` y `AGENTS.md`. Usa Node.js 18 o posterior y ejecuta lo siguiente.

```sh
npm run dev
```

Abre [la vista previa local](http://127.0.0.1:4173/juan.vasquez.dev/). Al recargar la página se regeneran los dos HTML. Para detener el servidor pulsa Ctrl+C. El sitio funciona con módulos nativos de Node y recursos locales.

## Primera publicación

El ZIP de entrega incluye un repositorio Git nuevo en `main` con `origin` apuntando a [Rf0-D/juan.vasquez.dev](https://github.com/Rf0-D/juan.vasquez.dev). Extrae la carpeta completa en un directorio propio. Conserva la carpeta oculta `.git`.

Abre una terminal en la carpeta extraída y revisa los datos que quedarán visibles en Internet. El sitio muestra el correo profesional y ofrece los CV de ambos idiomas. Con un repositorio público, también se podrán consultar los archivos fuente.

```sh
git remote -v
git status
npm run check
```

Si el remoto coincide y las pruebas pasan, crea el primer commit con tu identidad de Git. Los archivos de `docs/` ya vienen generados. Si solo necesitas publicar la primera versión, puedes hacerlo con Git sin instalar Node.

```sh
git add .
git commit -m "feat: publicar portafolio bilingüe de Juan Vásquez"
git push -u origin main
```

Luego abre [Settings → Pages](https://github.com/Rf0-D/juan.vasquez.dev/settings/pages). En **Build and deployment**, selecciona **Deploy from a branch**. Elige la rama **main** y la carpeta **/docs**. Pulsa **Save**. La dirección prevista es [rf0-d.github.io/juan.vasquez.dev/](https://rf0-d.github.io/juan.vasquez.dev/).

Puedes seguir el despliegue desde [Actions](https://github.com/Rf0-D/juan.vasquez.dev/actions). Al terminar, comprueba el enlace **Visit site** en la configuración de Pages.

### Si al extraer el ZIP falta la carpeta .git

Solo si `git status` indica que la carpeta extraída no es un repositorio y estás fuera de otro repositorio, ejecuta estos dos comandos antes del primer commit.

```sh
git init -b main
git remote add origin https://github.com/Rf0-D/juan.vasquez.dev.git
```

Si el remoto ya tiene commits, clónalo en otra carpeta y copia los archivos del proyecto conservando el `.git` del clon. Revisa las diferencias antes de confirmar. Evita sobrescribir el historial remoto.

## Iterar con Codex

1. Abre el repositorio en Codex y crea una rama de trabajo con `git switch -c mejora/proyectos`.
2. Describe el cambio. Por ejemplo, «Ajusta las tecnologías de Find All en los dos idiomas, mantén la distribución alternada y ejecuta las pruebas. Déjame revisar los cambios antes de hacer commit».
3. Ejecuta `npm run dev` y revisa la vista local en escritorio y móvil.
4. Usa `npm run check`, `git status` y `git diff`. Incluye tanto el código fuente modificado como las páginas regeneradas de `docs/` en el commit.
5. Al aprobar el resultado, integra la rama en `main` y haz push. Los cambios publicados proceden de `main/docs`.

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| `src/perfil.mjs` | Perfil, trayectoria, formación, proyectos, tecnologías y textos en ambos idiomas |
| `src/build.mjs` y `src/icons.mjs` | Plantillas HTML e iconos |
| `docs/style.css` | Tipografía, color y disposición adaptable |
| `docs/app.js` | Menú, idiomas, filtros, diálogos y contacto |
| `docs/timeline.js` | Apertura al bajar y cierre al subir en Trayectoria |
| `docs/assets/` | Imágenes, fuentes con licencias y currículums |
| `test/` | Pruebas de enlaces, traducciones, casos, trayectoria y rutas de Pages |

Cada elemento de `projects` comparte su lista `tools` entre la ficha y el diálogo. `tagline` y `chapters` forman el caso. El campo opcional `scope` cambia el rótulo de las tecnologías cuando la lista corresponde a la empresa. Al completar la lista de un proyecto concreto, elimina su `scope`.

### CV opcionales

Los PDF están incluidos. Puedes reemplazarlos con los mismos nombres o regenerarlos desde el perfil con Python 3, Node.js, ReportLab y FontTools.

```sh
python -m pip install reportlab fonttools
python src/cv.py
```

Verifica visualmente los dos CV antes de publicar cambios en los PDF.

[Documentación de GitHub Pages sobre la rama y la carpeta de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
