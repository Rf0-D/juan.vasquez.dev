// El borde superior de cada resumen cruza dos umbrales distintos para
// evitar aperturas y cierres repetidos con pequeños movimientos del dedo.
(() => {
  'use strict';
  const list = document.getElementById('jobs');
  const mast = document.querySelector('.mast');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const jobs = [...list.querySelectorAll('details')].map(el => ({
    el, summary:el.querySelector('summary'), body:el.querySelector('.entry-detail'),
    manualClose:false, animation:null, target:el.open
  }));
  let y = Math.max(0,window.scrollY);
  let direction = 1;
  let scheduled = false;
  let jumping = false;
  let timer;

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(inspect);
  }

  function cancel(row) {
    if (!row.animation) return;
    row.animation.onfinish = null;
    row.animation.cancel();
    row.animation = null;
  }

  function setOpen(row, open, instant = false) {
    if ((row.animation ? row.target : row.el.open) === open) return;
    const start = row.el.open ? row.body.getBoundingClientRect().height : 0;
    cancel(row);
    row.target = open;
    if (instant || reduced.matches || !row.body.animate) {
      row.el.open = open;
      return;
    }
    // En el cierre, conservar el contenido hasta el último fotograma.
    row.el.open = true;
    const end = open ? row.body.getBoundingClientRect().height : 0;
    const animation = row.body.animate([
      {height:start+'px',opacity:start ? 1 : 0,overflow:'hidden'},
      {height:end+'px',opacity:open ? 1 : 0,overflow:'hidden'}
    ], {duration:open ? 325 : 240,easing:'cubic-bezier(.2,.65,.3,1)'});
    row.animation = animation;
    animation.onfinish = () => {
      row.el.open = open;
      row.animation = null;
      schedule();
    };
  }

  function inspect() {
    scheduled = false;
    if (jumping || list.hidden) return;
    const top = mast.getBoundingClientRect().bottom;
    const readLine = top + (innerHeight-top)*.60;
    const exitLine = top + (innerHeight-top)*.68;
    if (direction < 0 || y === 0) {
      // El recorrido inverso cierra primero el cargo más antiguo visible.
      for (let i=jobs.length-1;i>=0;i--) {
        const row = jobs[i];
        const rect = row.summary.getBoundingClientRect();
        if (rect.top >= exitLine || y === 0) {
          row.manualClose = false;
          setOpen(row,false,rect.top >= innerHeight);
        }
      }
      return;
    }
    for (const row of jobs) {
      const rect = row.summary.getBoundingClientRect();
      if (rect.top >= exitLine) row.manualClose = false;
      if (rect.height <= 0 || rect.bottom <= top || rect.top > readLine) continue;
      if (!row.manualClose) {
        setOpen(row,true);
        // Recalcular la siguiente posición cuando termine el movimiento.
        if (row.animation) break;
      }
    }
  }

  jobs.forEach(row => {
    // El navegador conserva la activación accesible de summary con Enter y espacio.
    row.summary.addEventListener('click', () => {
      const opening = !row.el.open;
      cancel(row);
      row.target = opening;
      row.manualClose = !opening;
    });
  });

  // Los saltos por el menú no deben cambiar la posición del destino.
  function resume() {
    clearTimeout(timer);
    jumping = false;
    y = Math.max(0,window.scrollY);
    if (location.hash === '#trayectoria' && y > 0) direction = 1;
    else if (y > 0) return;
    schedule();
  }
  function pause() {
    jumping = true;
    clearTimeout(timer);
    timer = setTimeout(resume,175);
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click',pause));
  document.querySelector('[aria-controls="jobs"]').addEventListener('click', () => {
    direction = 1;
    schedule();
  });
  if (location.hash) pause();
  addEventListener('scroll', () => {
    const next = Math.max(0,window.scrollY);
    if (next !== y) direction = Math.sign(next-y);
    y = next;
    if (jumping) pause();
    else schedule();
  },{passive:true});
  addEventListener('scrollend', () => { if (jumping) resume(); });
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  reduced.addEventListener('change', () => {
    if (reduced.matches) jobs.forEach(row => row.animation?.finish());
  });
  schedule();
})();
