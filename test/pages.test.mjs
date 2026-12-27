import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { load } from 'cheerio/slim';
import { projects } from '../src/data/perfil.ts';

const dir = new URL('../dist/', import.meta.url);

const site = new URL(
  'https://rf0-d.github.io/juan.vasquez.dev/'
);

const paths = {
  es: '',
  en: 'en/'
};

function checkPath(ref, source) {
  const url = new URL(ref, source);

  assert.ok(
    url.href.startsWith(site.href),
    url.href
  );

  const relative = url.pathname.slice(site.pathname.length);

  const file = new URL(
    relative + (url.pathname.endsWith('/') ? 'index.html' : ''),
    dir
  );

  assert.ok(existsSync(file), file.href);
}

for (const [lang, route] of Object.entries(paths)) {
  const html = readFileSync(
    new URL(route + 'index.html', dir),
    'utf8'
  );

  const $ = load(html);
  const origin = new URL(route, site);

  test(lang + ' · Pages sirve enlaces, scripts, imágenes y CV bajo la ruta del repositorio', () => {
    assert.equal(
      $('link[rel="canonical"]').attr('href'),
      origin.href
    );

    for (const el of $('[href],[src]')) {
      const ref = $(el).attr('href') ?? $(el).attr('src');

      // Enlaces previamente permitidos.
      if (/^(?:#|mailto:|https:\/\/www.linkedin.com\/)/.test(ref)) {
        continue;
      }

      // Enlace externo de SafetyCo.
      if ($(el).is('a[href]') && ref === 'https://safetyco.cl/') {
        continue;
      }

      // Enlaces externos de proyectos.
      if ($(el).is('a.project-preview')) {
        const validDemo = projects.some(
          project => project.demo?.url === ref
        );

        assert.ok(validDemo, `Demo no registrada: ${ref}`);

        continue;
      }

      // Validación de recursos internos.
      checkPath(ref, origin);
    }

    assert.equal($('script[type="module"][src]').length, 1);
    assert.equal($('a[download]').length, 2);
  });

  test(lang + ' · el selector cambia al otro idioma sin salir del sitio', () => {
    const other = lang === 'es' ? 'en' : 'es';
    const expected = new URL(paths[other], site);

    assert.equal(
      $('a.lang').attr('href'),
      expected.pathname
    );

    assert.equal(
      $('a.lang').attr('hreflang'),
      other
    );

    assert.equal(
      $('link[hreflang="' + other + '"]').attr('href'),
      expected.href
    );
  });
}

test('Fuentes y fondo de la hoja de estilos', () => {
  const css = readFileSync(
    new URL('style.css', dir),
    'utf8'
  );

  const refs = [...css.matchAll(/url\(([^)]+)\)/g)];

  assert.ok(refs.length >= 5);

  for (const [, ref] of refs) {
    checkPath(ref, new URL('style.css', site));
  }
});