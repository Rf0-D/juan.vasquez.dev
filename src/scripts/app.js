(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const menu = $('#menu'), nav = $('#nav'), lang = $('.lang');
  const query = new URLSearchParams(location.search);
  const tabs = $$('#trayectoria .filters button');
  const links = $$('nav a');
  const sections = links.map(a => $(a.hash));
  const spanish = document.documentElement.lang === 'es';
  const other = lang.getAttribute('href');
  const media = matchMedia('(max-width:800px)');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('show', open);
  }
  menu.addEventListener('click', e => {
    const opening = !nav.classList.contains('show');
    setMenu(opening);
    if (opening && e.detail === 0) links[0].focus();
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.mast')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('show')) {
      setMenu(false);
      menu.focus();
    }
  });
  media.addEventListener('change', () => setMenu(false));

  // Un enlace directo se posiciona sin atravesar la trayectoria con una animación.
  // Los saltos posteriores desde el menú sí pueden animarse.
  document.addEventListener('click', e => {
    if (e.target.closest('a[href^="#"]')) document.documentElement.classList.add('nav-ready');
  });
  const projectFilters = $$('.project-filter button');
  const projects = $$('#portfolio article');
  let currentGroup = 'all';
  function selectGroup(group) {
    currentGroup = group;
    projectFilters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.group === group)));
    projects.forEach(row => { row.hidden = group !== 'all' && row.dataset.group !== group; });
  }
  const initialGroup = query.get('projects');
  if (projectFilters.some(button => button.dataset.group === initialGroup)) selectGroup(initialGroup);
  projectFilters.forEach(btn => btn.addEventListener('click', () => {
    selectGroup(btn.dataset.group);
    if (location.protocol !== 'file:') {
      const here = new URL(location.href);
      if (currentGroup === 'all') here.searchParams.delete('projects');
      else here.searchParams.set('projects', currentGroup);
      history.replaceState(null, '', here);
    }
    updateNav();
  }));

  let selected = '';
  function show(id) {
    selected = id;
    tabs.forEach(tab => {
      const key = tab.getAttribute('aria-controls');
      tab.setAttribute('aria-pressed', String(key === id));
      document.getElementById(key).hidden = key !== id;
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => {
    show(tab.getAttribute('aria-controls'));
    if (location.protocol !== 'file:') {
      const here = new URL(location.href);
      if (selected === 'study') here.searchParams.set('tab', selected);
      else here.searchParams.delete('tab');
      history.replaceState(null, '', here);
    }
    updateNav();
  }));
  show(query.get('tab') === 'study' ? 'study' : 'jobs');
  document.documentElement.classList.add('enhanced');
  function updateNav() {
    const last = document.documentElement.scrollHeight - innerHeight - scrollY <= 2;
    const idx = last ? links.length-1 : Math.max(0,sections.reduce((prev,section,i) =>
      section.getBoundingClientRect().top <= Math.max(100,innerHeight*.27) ? i : prev, 0));
    links.forEach((link,i) => {
      if (i === idx) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    const params = new URLSearchParams();
    if (selected === 'study') params.set('tab','study');
    if (currentGroup !== 'all') params.set('projects',currentGroup);
    const filter = params.toString() ? '?' + params.toString() : '';
    lang.setAttribute('href',other + filter + (idx ? links[idx].hash : ''));
  }
  let queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {updateNav();queued=false});
  }
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',onScroll);
  addEventListener('load',updateNav);
  updateNav();
  $$('.read-case').forEach(button => {
    const modal = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      modal.showModal();
      modal.scrollTop = 0;
    });
    modal.addEventListener('click', e => {
      if (e.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom) modal.close();
    });
  });

  const address = $('.email a');
  const status = $('.message');
  let timer;
  $('.copy').addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = spanish ? 'Correo copiado' : 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = spanish ? 'Seleccionado para copiar' : 'Selected for copying';
    }
    timer = setTimeout(() => {status.textContent = ''},3000);
  });
})();
