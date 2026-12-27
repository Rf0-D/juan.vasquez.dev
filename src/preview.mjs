// Vista previa local de la carpeta que publica GitHub Pages.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const dir = fileURLToPath(new URL('../docs/',import.meta.url));
const generator = fileURLToPath(new URL('build.mjs',import.meta.url));
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.webp':'image/webp', '.svg':'image/svg+xml',
  '.woff':'font/woff', '.pdf':'application/pdf', '.txt':'text/plain; charset=utf-8',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.ico':'image/x-icon'
};
const port = Number(process.env.PORT || 4173);
const host = '127.0.0.1';
const prefix = '/juan.vasquez.dev/';
const server = createServer(async (req,res) => {
  const send = (code,text) => {
    res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8'});
    res.end(text);
  };
  if (!['GET','HEAD'].includes(req.method)) return send(405,'Método no permitido');
  let path;
  try {
    path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  } catch {
    return send(400,'Ruta inválida');
  }
  if (path === '/' || path === prefix.slice(0,-1)) {
    res.writeHead(302, {Location:prefix + new URL(req.url,'http://localhost').search});
    return res.end();
  }
  if (!path.startsWith(prefix)) return send(404,'Archivo no encontrado');
  path = path.slice(prefix.length-1);
  if (path === '/') path = '/index.html';
  const file = resolve(dir,'.' + path);
  const mime = types[extname(file).toLowerCase()];
  if (!file.startsWith(resolve(dir)+sep) || !mime) return send(404,'Archivo no encontrado');
  // La recarga del navegador también refleja las ediciones de perfil y plantilla.
  if (path === '/index.html' || path === '/en.html') {
    try {
      execFileSync(process.execPath,[generator],{stdio:'inherit'});
    } catch {
      return send(500,'No se pudo generar la página. Revisa la terminal.');
    }
  }
  try {
    const data = await readFile(file);
    res.writeHead(200,{'Content-Type':mime,'Content-Length':data.length,'Cache-Control':'no-store'});
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    send(404,'Archivo no encontrado');
  }
});
server.on('error',error=>{
  console.error(error.code==='EADDRINUSE' ? 'El puerto ya está ocupado. Cierra la otra vista previa o cambia PORT.' : error.message);
  process.exitCode=1;
});
server.listen(port,host,()=>console.log('Cold.dev en http://'+host+':'+server.address().port+prefix+' · Recarga para ver cambios. Ctrl+C para cerrar.'));
