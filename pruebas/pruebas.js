/*
 * =============================================================================
 * 
 *                              P R U E B A S
 * 
 * =============================================================================
 * Ejecuta las escenas de la lista y compara el resultado de cada una con su
 * referencia, para saber si un cambio en "socorro" alteró su comportamiento.
 * 
 *   npm run pruebas                          Compara todas las escenas
 *   npm run pruebas -- influjo circularia    Compara sólo las escenas nombradas
 *   npm run pruebas:actualizar -- influjo    Reescribe la referencia de las escenas nombradas
 *                                            (o de todas, si no se nombra ninguna)
 *   npm run pruebas -- --fuentes ../otra/src Usa el código de otra carpeta
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Escenario} from './escenario.js';
import ESCENAS from './escenas.js';

const REFERENCIAS = path.join(path.dirname(fileURLToPath(import.meta.url)), 'referencias');
const TOLERANCIA  = 0.002;   // Las referencias guardan 3 decimales: se ignoran las diferencias de redondeo
const DIFERENCIAS = 3;       // Cantidad máxima de diferencias (esperado → obtenido) que se muestran por sección


// -----------------------------------------------------------------
//  Lectura de los argumentos y ejecución
// -----------------------------------------------------------------
const _argumentos = process.argv.slice(2);
const _actualizar = _ARGUMENTO$extraer('--actualizar', false);
const _fuentes    = _ARGUMENTO$extraer('--fuentes', true);
const _ajenos     = _argumentos.filter((nombre) => !ESCENAS.some((e) => e.nombre == nombre && !e.shader));
if (_ajenos.length > 0) {
    console.error(`No hay una prueba llamada "${_ajenos.join('", "')}".`);
    process.exit(1);
}
const _elegidas = ESCENAS.filter((e) => !e.shader && (_argumentos.length == 0 || _argumentos.includes(e.nombre)));
const _escenario = await Escenario(_fuentes);
let _fallidas = 0;
for (const _prueba of _elegidas) {
    if (!await _PRUEBA$ejecutar(_prueba))
        _fallidas++;
}
if (!_actualizar) {
    console.log(_fallidas == 0 ? `\nSin cambios en ${_elegidas.length} escenas.` : 
                                 `\nCambiaron ${_fallidas} de ${_elegidas.length} escenas. Si es lo que buscabas: npm run pruebas:actualizar`);
}
process.exitCode = _fallidas == 0 ? 0 : 1;


// --------------------------------------------------------------------------------------------------
//   FUNCIONES PRIVADAS
// vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv

function _ARGUMENTO$extraer(nombre, conValor) {
    const _posicion = _argumentos.indexOf(nombre);
    if (_posicion < 0)
        return undefined;
    const _extraidos = _argumentos.splice(_posicion, conValor ? 2 : 1);
    return conValor ? path.resolve(_extraidos[1]) : true;
}

/**
 * _PRUEBA$ejecutar
 * Ejecuta una escena y la compara con su referencia (o la reescribe).
 * Retorna "false" si la escena cambió o si no pudo completarse.
 */
async function _PRUEBA$ejecutar(prueba) {
    const _archivo = path.join(REFERENCIAS, prueba.nombre + '.txt');
    let _obtenido;
    try {
        _obtenido = await _escenario.representar(prueba);
    }
    catch (error) {
        console.log(`✗ ${prueba.nombre}: la escena falló\n    ${error.stack.split('\n').slice(0, 3).join('\n    ')}`);
        return false;
    }
    if (_actualizar) {
        fs.writeFileSync(_archivo, _obtenido.replaceAll('\n', os.EOL));
        console.log(`✓ ${prueba.nombre}: referencia actualizada`);
        return true;
    }
    if (!fs.existsSync(_archivo)) {
        console.log(`✗ ${prueba.nombre}: no tiene referencia. Para crearla: npm run pruebas:actualizar -- ${prueba.nombre}`);
        return false;
    }
    const _diferencias = _PRUEBA$comparar(fs.readFileSync(_archivo, 'utf8').split(/\r?\n/), _obtenido.split('\n'));
    console.log(_diferencias.length == 0 ? `✓ ${prueba.nombre}` : `✗ ${prueba.nombre}\n${_diferencias.join('\n')}`);
    return _diferencias.length == 0;
}

/**
 * _PRUEBA$comparar
 * Compara dos resultados renglón a renglón, en cada una de sus secciones,
 * y retorna las primeras diferencias ya redactadas.
 */
function _PRUEBA$comparar(esperado, obtenido) {
    const _diferencias = [];
    const _secciones = [_SECCION$separar(esperado), _SECCION$separar(obtenido)];
    for (const _titulo of Object.keys({..._secciones[0], ..._secciones[1]})) {
        const _renglonesA = _secciones[0][_titulo] ?? [];
        const _renglonesB = _secciones[1][_titulo] ?? [];
        const _esTabla = _titulo.startsWith('RESUMEN') || _titulo.startsWith('DETALLE');
        const _columnas = _esTabla ? (_renglonesB[0] ?? '').trim().split(/\s{2,}/) : [];
        let _cantidad = 0;
        for (let i = 0; i < Math.max(_renglonesA.length, _renglonesB.length); i++) {
            const _a = _renglonesA[i] ?? '';
            const _b = _renglonesB[i] ?? '';
            const _texto = _esTabla ? _TABLA$comparar(_a, _b, _columnas) : (_a == _b ? '' : `"${_a.trim()}" pasó a ser "${_b.trim()}"`);
            if (_texto) {
                if (_cantidad < DIFERENCIAS)
                    _diferencias.push(`    ${_titulo.split(' ')[0].toLowerCase()}: ${_texto}`);
                _cantidad++;
            }
        }
        if (_cantidad > DIFERENCIAS)
            _diferencias.push(`    ${_titulo.split(' ')[0].toLowerCase()}: y ${_cantidad - DIFERENCIAS} renglones más`);
    }
    return _diferencias;
}

function _SECCION$separar(renglones) {
    const _secciones = {};
    let _titulo;
    for (const _renglon of renglones) {
        if (/^(ESCENA|RESUMEN|DETALLE|EXPORTACIÓN)/.test(_renglon)) {
            _titulo = _renglon;
            _secciones[_titulo] = [];
        }
        else if (_titulo) {
            _secciones[_titulo].push(_renglon);
        }
    }
    return _secciones;
}

/**
 * _TABLA$comparar
 * Compara dos renglones de una tabla, dato por dato. Las diferencias numéricas
 * menores a la tolerancia no se tienen en cuenta.
 */
function _TABLA$comparar(a, b, columnas) {
    const _a = a.trim().split(/\s{2,}/);
    const _b = b.trim().split(/\s{2,}/);
    const _cambios = [];
    for (let i = 0; i < Math.max(_a.length, _b.length); i++) {
        if (_a[i] !== _b[i] && !(Math.abs(_a[i] - _b[i]) <= TOLERANCIA + Math.abs(_a[i]) * 1e-9))
            _cambios.push(`${columnas[i]} ${_a[i] || '(nada)'} → ${_b[i] || '(nada)'}`);
    }
    return _cambios.length == 0 ? '' : `cuadro ${_a[0] || _b[0]}, ${_cambios.join(', ')}`;
}
