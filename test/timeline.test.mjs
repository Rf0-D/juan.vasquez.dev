import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {work} from '../src/data/perfil.ts';

const source = readFileSync(new URL('../src/scripts/timeline.js',import.meta.url),'utf8');

// Reproduce los eventos de scroll y las medidas que recibe el controlador.
function setup({reduced = true, hidden = false} = {}) {
  const window = {scrollY:0};
  let animations = 0;
  const events = {};
  const frames = [];
  const jobs = work.map((_,i)=>{
    const job = { open:false, top:950 + 180*i };
    const header = {
      addEventListener(_,handler){job.select=()=>{handler();job.open=!job.open}},
      getBoundingClientRect(){return {top:job.top,bottom:job.top+100,height:100}}
    };
    const body = {
      getBoundingClientRect:()=>({height:180}),
      animate(){
        animations++;
        job.motion={cancel(){this.oncancel?.()}, finish(){this.onfinish?.()}};
        return job.motion;
      }
    };
    job.querySelector = sel => sel==='summary'?header:body;
    return job;
  });
  const list = {hidden,querySelectorAll:()=>jobs};
  const mast = {getBoundingClientRect:()=>({bottom:70})};
  const filter = {addEventListener(_,fn){events.filter=fn}};
  const document = {
    getElementById:()=>list,
    querySelectorAll:()=>[],
    querySelector:sel=>sel==='.mast'?mast:filter
  };
  runInNewContext(source,{
    window, document, location:{hash:''}, innerHeight:900,
    matchMedia:()=>({matches:reduced,addEventListener(){}}),
    requestAnimationFrame:fn=>frames.push(fn),
    addEventListener:(name,fn)=>{events[name]=fn},
    clearTimeout,setTimeout
  });
  function scroll(delta){
    window.scrollY=Math.max(0,window.scrollY+delta);
    jobs.forEach(j=>j.top-=delta);
    events.scroll();
    frames.splice(0).forEach(fn=>fn());
  }
  return {jobs,list,scroll,events,opened:()=>jobs.filter(j=>j.open).length,animated:()=>animations};
}

test('Apertura progresiva y preferencia de movimiento reducido',()=>{
  const env=setup();
  env.scroll(0);
  assert.equal(env.opened(),0);
  env.scroll(420);
  assert.equal(env.opened(),1);
  for(let n=2;n<=work.length;n++) {
    env.scroll(180);
    assert.equal(env.opened(),n);
  }
  assert.equal(env.animated(),0);
});
test('Un cierre manual se respeta hasta salir y volver a la zona de lectura',()=>{
  const env=setup({reduced:false});
  env.scroll(450);
  assert.ok(env.jobs[0].open);
  assert.equal(env.animated(),1);
  env.jobs[0].select();
  env.scroll(-20);
  env.scroll(20);
  assert.equal(env.jobs[0].open,false);
  env.scroll(-380);
  env.scroll(380);
  assert.ok(env.jobs[0].open);
});
test('La pestaña de formación detiene la apertura de los cargos ocultos',()=>{
  const env=setup({hidden:true});
  env.scroll(425);
  assert.equal(env.opened(),0);
  env.list.hidden=false;
  env.events.filter();
  env.scroll(0);
  assert.equal(env.opened(),1);
});
for (const file of ['index.html','en/index.html']) {
  test(file+' · avatar, icono del encabezado y controlador de experiencia',()=>{
    const html=readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
    assert.match(html,/<header[^>]*>[\s\S]*?<img[^>]+magic-code\.webp[^>]*>[\s\S]*?<\/header>/);
    assert.match(html,/class="hero-art">\s*<img[^>]+avatar\.webp/);
    assert.ok(html.includes('<script type="module" src="/juan.vasquez.dev/_astro/'));
    assert.doesNotMatch(html,/dragon\.svg|valparaiso\.webp/);
  });
}
test('Las seis experiencias se cierran en orden inverso y vuelven a abrirse',()=>{
  const env=setup();
  for (let cycle=0;cycle<2;cycle++) {
    env.scroll(420);
    for(let n=2;n<=work.length;n++) env.scroll(180);
    assert.equal(env.opened(),work.length);
    for(let n=work.length-1;n>0;n--) {
      env.scroll(-180);
      assert.deepEqual(env.jobs.map(row=>row.open),work.map((_,i)=>i<n));
    }
    env.scroll(-420);
    assert.equal(env.opened(),0);
  }
});
test('La animación puede cambiar de dirección sin aplicar un cierre obsoleto',()=>{
  const env=setup({reduced:false});
  env.scroll(420);
  const row=env.jobs[0];
  env.scroll(-150);
  const closing=row.motion;
  env.scroll(150);
  closing.finish();
  row.motion.finish();
  assert.ok(row.open);
  env.scroll(-150);
  row.motion.finish();
  assert.equal(row.open,false);
});
test('Una pequeña oscilación cerca del umbral conserva el detalle abierto',()=>{
  const env=setup();
  env.scroll(385);
  assert.equal(env.opened(),1);
  env.scroll(-25);
  assert.equal(env.opened(),1);
  env.scroll(-50);
  assert.equal(env.opened(),0);
});
