import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from 'cheerio/slim';

import {
  profile,
  work,
  education,
  projects,
  skills
} from '../src/data/perfil.ts';

const dist = new URL('../dist/', import.meta.url);

const textOf = el =>
  el.text().replace(/\s+/g, ' ').trim();

test('Períodos de las seis funciones de SafetyCo', () => {
  assert.deepEqual(
    work.map(row => row.period.es),
    [
      'Jun 2026 – Actualidad',
      'Jun 2025 – Jun 2026',
      'Mar 2024 – May 2025',
      'Oct 2023 – Mar 2024',
      'Jun 2022 – Oct 2023',
      'Abr 2021 – Jun 2022'
    ]
  );

  assert.ok(
    work.every(row => row.cv.es && row.cv.en)
  );
});

for (const [lang, file, label] of [
  ['es', 'index.html', 'Leer caso'],
  ['en', 'en/index.html', 'Read case study']
]) {
  const html = readFileSync(
    new URL(file, dist),
    'utf8'
  );

  const $ = load(html);

  test(lang + ' · perfil, experiencia y educación', () => {
    assert.equal($('html').attr('lang'), lang);
    assert.equal($('h1').length, 1);
    assert.equal(textOf($('h1')), profile.name);
    const bio = $('.bio').clone();

    bio.find('.company-tooltip').remove();

    assert.equal(textOf(bio), profile.bio[lang]);
    for (const item of [...work, ...education, ...skills]) {
      assert.ok(
        $('body').text().includes(item.title[lang])
      );

      if (item.period) {
        assert.ok(
          $('body').text().includes(item.period[lang])
        );
      }
    }

    assert.equal($('#jobs details').length, work.length);
    assert.equal($('#study > li').length, education.length);

    assert.doesNotMatch(
      html,
      /undefined|null|Lorem ipsum|TODO:/
    );
  });

  test(lang + ' · controles, identificadores y contacto', () => {
    const ids = $('[id]')
      .map((_, el) => $(el).attr('id'))
      .get();

    assert.equal(new Set(ids).size, ids.length);

    for (const attr of [
      'aria-controls',
      'aria-labelledby',
      'aria-describedby'
    ]) {
      for (const el of $('[' + attr + ']')) {
        for (const key of $(el).attr(attr).split(' ')) {
          assert.ok(ids.includes(key), key);
        }
      }
    }

    for (const a of $('a[href^="#"]')) {
      assert.ok(
        ids.includes($(a).attr('href').slice(1))
      );
    }

    assert.ok(
      html.includes('href="' + profile.linkedin + '"')
    );

    assert.ok(
      html.includes('href="mailto:' + profile.email + '"')
    );

    assert.doesNotMatch(html, /tel:|\+56\s?9/);
  });

  test(lang + ' · CV descargable en su idioma', () => {
    const pdf =
      'assets/Juan-Vasquez-' + lang.toUpperCase() + '.pdf';

    for (const a of $('a[download]')) {
      assert.equal(
        $(a).attr('href'),
        '/juan.vasquez.dev/' + pdf
      );
    }

    assert.equal(
      readFileSync(new URL(pdf, dist))
        .subarray(0, 5)
        .toString(),
      '%PDF-'
    );
  });

  test(lang + ' · fichas de proyectos con portadas y miniaturas', () => {
    const cards = $('#portfolio > article');

    assert.deepEqual(
      cards.map((_, el) => el.attribs.id).get(),
      projects.map(p => p.id)
    );

    assert.deepEqual(
      cards.map((_, el) => el.attribs['data-group']).get(),
      [
        'company',
        'company',
        'company',
        'company',
        'personal',
        'personal'
      ]
    );

    assert.equal(
      new Set(projects.map(p => p.cover)).size,
      6
    );

    for (const item of projects) {
      const card = $('#' + item.id);
      const image = card.find('img');

      const expectedImage =
        item.demo?.thumbnail ?? item.cover;

      const expectedAlt = item.demo
        ? `Preview ${item.title[lang]}`
        : item.alt[lang];

      assert.equal(
        image.attr('src'),
        '/juan.vasquez.dev/assets/' + expectedImage
      );

      assert.equal(image.attr('alt'), expectedAlt);

      assert.ok(
        readFileSync(
          new URL('assets/' + expectedImage, dist)
        ).length > 0
      );

      assert.equal(
        textOf(card.find('h3')),
        item.title[lang]
      );

      assert.ok(
        card.text().includes(item.intro[lang])
      );

      const preview = card.find('a.project-preview');

      if (item.demo) {
        assert.equal(preview.length, 1);
        assert.equal(preview.attr('href'), item.demo.url);
        assert.equal(preview.attr('target'), '_blank');

        assert.equal(
          preview.attr('rel'),
          'noopener noreferrer'
        );
      } else {
        assert.equal(preview.length, 0);
      }
    }

    assert.equal(
      $('[aria-controls="portfolio"]').length,
      3
    );
  });

  test(lang + ' · cada botón apunta a un caso con su propio cierre', () => {
    assert.equal(
      $('dialog.project-case').length,
      projects.length
    );

    for (const item of projects) {
      const button = $('#' + item.id + ' .read-case');

      assert.equal(button.length, 1);
      assert.equal(textOf(button), label);

      assert.equal(
        button.attr('aria-controls'),
        'case-' + item.id
      );

      assert.equal(
        button.attr('aria-describedby'),
        'title-' + item.id
      );

      assert.equal(
        button.attr('aria-haspopup'),
        'dialog'
      );

      assert.equal(
        $('#case-' + item.id +
          ' form[method="dialog"] button.close[autofocus]'
        ).length,
        1
      );
    }
  });

  test(lang + ' · tecnologías de las fichas y los diálogos', () => {
    for (const item of projects) {
      assert.ok(item.tools.length > 0);

      assert.equal(
        new Set(item.tools).size,
        item.tools.length
      );

      const title = item.scope?.[lang] ??
        (lang === 'es'
          ? 'Tecnologías utilizadas'
          : 'Technologies used');

      for (const id of [item.id, 'case-' + item.id]) {
        const stack = $('#' + id + ' ul.stack');

        assert.equal(
          stack.attr('aria-label'),
          title
        );

        assert.deepEqual(
          stack.find('li')
            .map((_, li) => textOf($(li)))
            .get(),
          item.tools
        );
      }
    }
  });

  test(lang + ' · títulos y apartados de cada caso', () => {
    assert.equal(
      new Set(
        projects.map(p => p.tagline[lang])
      ).size,
      projects.length
    );

    for (const item of projects) {
      const dialog = $('#case-' + item.id);

      assert.equal(
        textOf(dialog.find('strong')),
        item.title[lang]
      );

      assert.equal(
        textOf(dialog.find('h3')),
        item.tagline[lang]
      );

      assert.ok(item.chapters.length >= 2);

      for (const [i, chapter] of item.chapters.entries()) {
        assert.equal(
          textOf(dialog.find('h4').eq(i)),
          chapter.title[lang]
        );

        assert.equal(
          textOf(dialog.find('p').eq(i)),
          chapter.body[lang]
        );
      }
    }
  });
}