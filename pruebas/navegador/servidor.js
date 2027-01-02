/*
 * =============================================================================
 * 
 *                              S E R V I D O R
 * 
 * =============================================================================
 * Muestra las escenas de prueba en el navegador, con "p5js" y Three.js de verdad.
 * Sirve los archivos de "src" tal como están, sin necesidad de hacer el build.
 * Sólo responde a este equipo.
 * 
 *   npm run pruebas:ver
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const RAIZ   = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUERTO = Number(process.env.PUERTO ?? 4300);
const TIPOS  = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json'};

const _servidor = http.createServer((pedido, respuesta) => {
    const _ruta = decodeURIComponent(new URL(pedido.url, 'http://localhost').pathname);
    const _archivo = _ARCHIVO$buscar(_ruta == '/' ? '/pruebas/navegador/index.html' : _ruta);
    if (!_archivo) {
        respuesta.writeHead(404).end();
        return;
    }
    respuesta.writeHead(200, {
        'Content-Type': (TIPOS[path.extname(_archivo)] ?? 'text/plain') + '; charset=utf-8', 
        'Cache-Control': 'no-store'
    });
    fs.createReadStream(_archivo).pipe(respuesta);
});
_servidor.on('error', (error) => {
    console.error(error.code == 'EADDRINUSE' ? `El puerto ${PUERTO} está ocupado. Para usar otro: PUERTO=4301 npm run pruebas:ver` : error.message);
    process.exitCode = 1;
});
_servidor.listen(PUERTO, '127.0.0.1', () => console.log(`Escenas de prueba en http://127.0.0.1:${PUERTO} (Ctrl+C para terminar)`));


/**
 * _ARCHIVO$buscar
 * Devuelve el archivo que corresponde a una dirección. Prueba también con la
 * extensión ".js", porque los "import" de socorro no la llevan.
 */
function _ARCHIVO$buscar(ruta) {
    const _archivo = path.join(RAIZ, ruta);
    if (!_archivo.startsWith(RAIZ + path.sep))
        return undefined;
    return [_archivo, _archivo + '.js'].find((a) => fs.existsSync(a) && fs.statSync(a).isFile());
}
