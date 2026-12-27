import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const dir = new URL('../docs/',import.meta.url);
test('GitHub Pages · carpeta lista para publicar',()=>{
  for (const name of ['.nojekyll','index.html','en.html','assets/Juan-Vasquez-ES.pdf','assets/Juan-Vasquez-EN.pdf']) {
    assert.ok(existsSync(new URL(name,dir)),name);
  }
});
for (const base of ['/', '/juan.vasquez.dev/']) {
  test('GitHub Pages · recursos relativos desde '+base,()=>{
    const site = new URL(base,'https://rf0-d.github.io');
    const sources = ['index.html','en.html','style.css'];
    for(const filename of sources) {
      const source = readFileSync(new URL(filename,dir),'utf8');
      const resources = [...source.matchAll(/(?:href="|src="|url\(["']?)([^"'\)]+)/g)].map(m=>m[1]);
      assert.ok(resources.length>0);
      for(const ref of resources) {
        if (/^(?:#|https:\/\/|mailto:)/.test(ref)) continue;
        const url = new URL(ref,new URL(filename,site));
        assert.ok(url.href.startsWith(site.href),filename+' → '+ref);
        const relativePath = url.pathname.slice(site.pathname.length);
        assert.ok(existsSync(new URL(relativePath,dir)),relativePath);
      }
    }
  });
}
