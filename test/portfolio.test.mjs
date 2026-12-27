import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {profile,work,education,projects,skills} from '../src/perfil.mjs';
const publicDir = new URL('../docs/',import.meta.url);

for(const [lang,name] of [['es','index.html'],['en','en.html']]){
  const html = readFileSync(new URL(name,publicDir),'utf8');
  test(lang+' · perfil y contenido de ambas pestañas',()=>{
    assert.ok(html.includes('lang="'+lang+'"'));
    assert.ok(html.includes(profile.name));
    assert.ok(html.includes(profile.bio[lang]));
    assert.equal((html.match(/<h1>/g)||[]).length,1);
    for(const item of [...work,...education,...skills,...projects.flatMap(item=>item.chapters)]){
      assert.ok(html.includes(item.title[lang]),item.title[lang]);
      if (item.period) assert.ok(html.includes(item.period[lang]));
    }
    assert.equal((html.match(/<details>/g)||[]).length,work.length);
    assert.doesNotMatch(html,/undefined|null|Lorem ipsum|TODO:/);
  });
  test(lang+' · recursos, secciones y controles',()=>{
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length);
    for(const [,key] of html.matchAll(/(?:aria-controls="|aria-labelledby="|aria-describedby="|href="#)([^"]+)"/g)){
      for (const id of key.split(' ')) assert.ok(ids.includes(id),id);
    }
    for(const [,file] of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)){
      assert.ok(existsSync(new URL(file,publicDir)),file);
    }
    assert.ok(html.includes('href="'+profile.linkedin+'"'));
    assert.ok(html.includes('href="mailto:'+profile.email+'"'));
    assert.doesNotMatch(html,/tel:|\+56\s?9/);
  });
  test(lang+' · CV descargable en su idioma',()=>{
    const pdf='assets/Juan-Vasquez-'+lang.toUpperCase()+'.pdf';
    assert.ok(html.includes(pdf+'" download'));
    assert.equal(readFileSync(new URL(pdf,publicDir)).subarray(0,5).toString(),'%PDF-');
  });
}
test('Archivos de fuentes locales',()=>{
  const css=readFileSync(new URL('style.css',publicDir),'utf8');
  for(const [,file] of css.matchAll(/url\(([^)]+)\)/g))assert.ok(existsSync(new URL(file,publicDir)),file);
});
test('Periodos de las seis funciones de SafetyCo según la captura',()=>{
  assert.deepEqual(work.map(row=>row.period.es),[
    'Jun 2026 – Actualidad','Jun 2025 – Jun 2026','Mar 2024 – May 2025',
    'Oct 2023 – Mar 2024','Jun 2022 – Oct 2023','Abr 2021 – Jun 2022'
  ]);
  assert.ok(work.every(row=>row.cv.es && row.cv.en));
});
for(const [lang,name] of [['es','index.html'],['en','en.html']]){
  test(lang+' · cuatro proyectos de empresa y dos personales con imagen y descripción',()=>{
    const html=readFileSync(new URL(name,publicDir),'utf8');
    const entries=[...html.matchAll(/<article class="project-grid" id="([^"]+)" data-group="([^"]+)"[\s\S]*?<\/article>/g)];
    assert.deepEqual(entries.map(([,id])=>id),projects.map(p=>p.id));
    assert.deepEqual(entries.map(([,_,group])=>group),['company','company','company','company','personal','personal']);
    assert.equal(new Set(projects.map(p=>p.cover)).size,6);
    for (const [index,item] of projects.entries()) {
      const row=entries[index][0];
      assert.ok(row.includes('./assets/'+item.cover));
      assert.ok(row.includes('alt="'+item.alt[lang]+'"'));
      assert.ok(row.includes(item.title[lang]));
      assert.ok(row.includes(item.intro[lang]));
    }
    assert.equal((html.match(/aria-controls="portfolio"/g)||[]).length,3);
  });
}
for (const [lang,file,label] of [['es','index.html','Leer caso'],['en','en.html','Read case study']]) {
  const html=readFileSync(new URL(file,publicDir),'utf8');
  const cards=[...html.matchAll(/<article class="project-grid" id="([^"]+)"[\s\S]*?<\/article>/g)];
  const dialogs=[...html.matchAll(/<dialog class="project-case" id="case-([^"]+)"[\s\S]*?<\/dialog>/g)];
  const getTools=html=>[...html.match(/<ul class="stack"[^>]*>(.*?)<\/ul>/)[1].matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1]);
  test(lang+' · cada botón abre un único caso y cada caso se puede cerrar',()=>{
    assert.equal(cards.length,projects.length);
    assert.equal(dialogs.length,cards.length);
    assert.equal(html.split('>'+label+'</button>').length-1,projects.length);
    for(const [card,id] of cards) {
      const [dialog]=dialogs.filter(([,key])=>key===id);
      assert.ok(dialog);
      assert.ok(card.includes('aria-controls="case-'+id+'"'));
      assert.ok(card.includes('aria-describedby="title-'+id+'"'));
      assert.ok(card.includes('aria-haspopup="dialog"'));
      assert.ok(card.includes('>'+label+'</button>'));
      assert.match(dialog[0],/<form method="dialog"><button class="close" autofocus/);
    }
  });
  test(lang+' · las tecnologías corresponden a su proyecto y coinciden dentro y fuera del caso',()=>{
    for(const item of projects) {
      const [card]=cards.find(([,key])=>key===item.id);
      const [dialog]=dialogs.find(([,key])=>key===item.id);
      assert.ok(item.tools.length>0);
      assert.equal(new Set(item.tools).size,item.tools.length);
      assert.deepEqual(getTools(card),item.tools);
      assert.deepEqual(getTools(dialog),item.tools);
      const title=item.scope?.[lang]??(lang==='es'?'Tecnologías utilizadas':'Technologies used');
      assert.ok([card,dialog].every(el=>el.includes('aria-label="'+title+'"')));
    }
  });
  test(lang+' · cada caso tiene título y contenido propio en el idioma elegido',()=>{
    assert.equal(new Set(projects.map(p=>p.tagline[lang])).size,projects.length);
    for(const item of projects) {
      const [dialog]=dialogs.find(([,key])=>key===item.id);
      assert.ok(dialog.includes(item.title[lang]));
      assert.ok(dialog.includes(item.tagline[lang]));
      assert.ok(item.chapters.length>=2);
      for(const chapter of item.chapters) {
        assert.ok(dialog.includes('<h4>'+chapter.title[lang]+'</h4>'));
        assert.ok(dialog.includes('<p>'+chapter.body[lang]+'</p>'));
      }
    }
  });
}
