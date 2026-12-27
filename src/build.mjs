import {writeFileSync} from 'node:fs';
import {profile as p, education, work, projects, languages, skills} from './perfil.mjs';
import {icon} from './icons.mjs';

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const file = {es:'index.html', en:'en.html'};
const sections = ['inicio','trayectoria','proyecto','habilidades','contacto'];

for (const lang of ['es','en']) {
  const es = lang === 'es';
  const swap = es ? 'en' : 'es';
  const t = (a,b) => es ? a : b;
  const local = obj => escape(obj[lang]);
  const nav = t(['Inicio','Trayectoria','Proyectos','Habilidades','Contacto'],['Home','Career','Projects','Skills','Contact']);
  const logo = `<a class="brand" href="#inicio" aria-label="Cold.dev · ${nav[0]}"><img width="56" height="56" src="./assets/magic-code.webp" alt=""><span>Cold<span>.dev</span></span></a>`;
  const linkedin = `<a class="btn" target="_blank" rel="noopener noreferrer" href="${escape(p.linkedin)}">${icon('linkedin')}LinkedIn</a>`;
  const cv = `<a class="btn primary" href="./assets/Juan-Vasquez-${lang.toUpperCase()}.pdf" download>${icon('download')}${t('Descargar CV','Download CV')}</a>`;
  const email = `<a class="btn" href="mailto:${escape(p.email)}">${icon('mail')}${t('Correo','Email')}</a>`;
  const heading = title => `<h2><span class="slashes" aria-hidden="true">//</span>${title}</h2>`;
  const timeline = (data, id) => `<ol class="timeline" id="${id}" aria-label="${id==='jobs'? t('Experiencia profesional','Professional experience'):t('Formación','Education')}">
    ${data.map(entry=>`<li>
      <div class="when">${local(entry.period)}</div>
      <div class="entry">
        ${entry.details?`<details><summary><span class="entry-heading"><span class="entry-name">${local(entry.title)}</span><span class="org">${escape(entry.org)}${entry.mode ? `<span class="mode"> · ${local(entry.mode)}</span>` : ''}</span></span>
        <span class="entry-intro">${local(entry.intro)}</span><span class="expand">${icon('plus')}</span></summary>
        <ul class="entry-detail">${entry.details.map(v=>`<li>${local(v)}</li>`).join('')}</ul></details>`:
        `<h3 class="entry-name">${local(entry.title)}</h3><p class="org">${escape(entry.org)}</p>`}
      </div>
    </li>`).join('')}
  </ol>`;
  const technologies = item => {
    const label = item.scope ? local(item.scope) : t('Tecnologías utilizadas','Technologies used');
    return `<div class="technologies">
      <span class="tech-label">${label}</span>
      <ul class="stack" aria-label="${label}">${item.tools.map(tool=>`<li>${escape(tool)}</li>`).join('')}</ul>
    </div>`;
  };
  const caseDialog = item => `<dialog class="project-case" id="case-${item.id}" aria-labelledby="case-name-${item.id} case-title-${item.id}">
    <div class="case-head">
      <strong id="case-name-${item.id}">${local(item.title)}</strong>
      <form method="dialog"><button class="close" autofocus aria-label="${t('Cerrar caso','Close case study')}">${icon('close')}</button></form>
    </div>
    <article>
      <h3 id="case-title-${item.id}">${local(item.tagline)}</h3>
      ${technologies(item)}
      ${item.chapters.map(c=>`<h4>${local(c.title)}</h4><p>${local(c.body)}</p>`).join('\n      ')}
    </article>
  </dialog>`;
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(p.name)} · ${escape(p.role)} | Cold.dev</title>
  <meta name="description" content="${local(p.bio)}">
  <meta name="theme-color" content="#070d1b">
  <link rel="icon" type="image/webp" href="./assets/magic-code.webp">
  <link rel="alternate" hreflang="${swap}" href="./${file[swap]}">
  <link rel="preload" href="./assets/fonts/SpaceGrotesk_700Bold.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="./style.css">
  <script defer src="./app.js"></script>
  <script defer src="./timeline.js"></script>
</head>
<body>
  <a class="skip" href="#contenido">${t('Saltar al contenido','Skip to content')}</a>
  <header class="mast">
    <div class="wrap navline">
      ${logo}
      <nav id="nav" aria-label="${t('Principal','Main')}">${nav.map((txt,i)=>`<a href="#${sections[i]}"${i===0?' aria-current="location"':''}>${txt}</a>`).join('')}</nav>
      <div class="navtools">
        <a class="lang" href="./${file[swap]}" hreflang="${swap}" lang="${swap}" aria-label="${t('Switch to English','Cambiar a español')}">${icon('globe')}<span lang="es" class="${es?'on':''}">ES</span><span aria-hidden="true">/</span><span lang="en" class="${es?'':'on'}">EN</span></a>
        <button id="menu" aria-label="${t('Menú','Menu')}" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button>
      </div>
    </div>
  </header>
  <main id="contenido">
    <section id="inicio" class="hero">
      <div class="wrap lead">
        <div class="intro">
          <p class="location">${icon('pin')}${escape(p.location)}</p>
          <h1>${escape(p.name)}<span aria-hidden="true" class="cursor"></span></h1>
          <p class="role" lang="en">${escape(p.role)}</p>
          <p class="bio">${local(p.bio)}</p>
          <div class="actions">${cv}${linkedin}${email}</div>
        </div>
        <div class="hero-art">
          <img src="./assets/avatar.webp" fetchpriority="high" width="1254" height="1254" alt="${t('Avatar de Juan, un gato con capucha de dragón y auriculares programando en su portátil', 'Juan’s avatar, a cat in a dragon hoodie and headphones coding on a laptop')}">
        </div>
      </div>
    </section>
    <section id="trayectoria" class="wrap block">
      <div class="section-head">
        ${heading(nav[1])}
        <div class="filters" role="group" aria-label="${t('Filtrar trayectoria','Filter career')}">
          <button type="button" aria-pressed="true" aria-controls="jobs">${icon('work')}${t('Experiencia','Experience')}</button>
          <button type="button" aria-pressed="false" aria-controls="study">${icon('study')}${t('Formación','Education')}</button>
        </div>
      </div>
      ${timeline(work,'jobs')}
      ${timeline(education,'study')}
    </section>
    <section id="proyecto" class="wrap block">
      <div class="section-head">
        ${heading(nav[2])}
        <div class="filters project-filter" role="group" aria-label="${t('Filtrar proyectos','Filter projects')}">
          <button type="button" data-group="all" aria-pressed="true" aria-controls="portfolio">${t('Todos','All')}</button>
          <button type="button" data-group="company" aria-pressed="false" aria-controls="portfolio">SafetyCo</button>
          <button type="button" data-group="personal" aria-pressed="false" aria-controls="portfolio">${t('Personales','Personal')}</button>
        </div>
      </div>
      <div id="portfolio">
        ${projects.map(item => `<article class="project-grid" id="${item.id}" data-group="${item.group}" aria-labelledby="title-${item.id}">
          <img loading="lazy" decoding="async" src="./assets/${escape(item.cover)}" width="762" height="508" alt="${local(item.alt)}">
          <div class="project-text">
            <p class="project-kind">${item.group==='company'?'SafetyCo':t('Proyecto personal','Personal project')} <span aria-hidden="true">/</span> ${local(item.topic)}</p>
            <h3 id="title-${item.id}">${local(item.title)}</h3>
            <p>${local(item.intro)}</p>
            ${technologies(item)}
            <button type="button" class="btn read-case" aria-controls="case-${item.id}" aria-describedby="title-${item.id}" aria-haspopup="dialog">${icon('book')}${t('Leer caso','Read case study')}</button>
          </div>
        </article>`).join('')}
      </div>
      ${projects.map(caseDialog).join('\n      ')}
    </section>
    <section id="habilidades" class="wrap block">
      ${heading(t('Habilidades técnicas','Technical skills'))}
      <div class="skill-grid">${skills.map(s=>`<article><h3>${icon(s.icon)}${local(s.title)}</h3><p>${local(s.list)}</p></article>`).join('')}</div>
      <p class="language-note">${icon('globe')}${local(languages)}</p>
    </section>
    <section id="contacto" class="wrap block">
      ${heading(t('Contacto','Contact'))}
      <div class="contact-flex">
        <div class="email"><a href="mailto:${escape(p.email)}">${escape(p.email)}</a>
          <button class="copy" aria-label="${t('Copiar correo','Copy email')}" title="${t('Copiar correo','Copy email')}">${icon('copy')}</button>
          <span class="message" role="status"></span>
        </div>
        <div class="actions">${linkedin}${cv}</div>
      </div>
    </section>
  </main>
  <footer><div class="wrap">${logo}<span>© 2026 ${escape(p.fullName)}</span><span>${escape(p.location)}</span></div></footer>
</body>
</html>`;
  writeFileSync(new URL('../docs/' + file[lang],import.meta.url), html.replace(/[ \t]+$/gm, ""));
}
