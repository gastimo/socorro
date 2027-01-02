/*
 * =============================================================================
 * 
 *                            E S C E N A R I O
 * 
 * =============================================================================
 * Ejecuta una escena de prueba sin navegador, con el azar y el reloj fijos, y
 * describe lo ocurrido como texto. La misma escena con el mismo código da siempre
 * el mismo resultado.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {UtileriaP5, sumar} from './utileria.js';

const CARPETA   = path.dirname(fileURLToPath(import.meta.url));
const SEMILLA   = 4242;
const LAPSO     = 50;    // Milisegundos entre un cuadro y el siguiente
const RESUMEN   = 10;    // Cuadros que se suman en cada renglón del resumen
const MOMENTOS  = 4;     // Cantidad de veces en que se anota el detalle de los actores
const DETALLADOS = 20;   // Cantidad de actores que se anotan en cada detalle


/**
 * Escenario
 * Carga el código de "socorro" desde la carpeta indicada (por defecto, "src").
 * Node exige la extensión en los "import" y socorro no la escribe, así que se
 * trabaja con una copia temporal donde se las agrega. En esa copia, "p5" y
 * "three" se reemplazan por la utilería.
 */
export async function Escenario(fuentes = path.join(CARPETA, '..', 'src')) {
    globalThis.window ??= globalThis;
    globalThis.requestAnimationFrame ??= () => 0;
    
    const _temporal = fs.mkdtempSync(path.join(os.tmpdir(), 'socorro-pruebas-'));
    let _Orquestador, _Escena, _S, _CONFIG;
    try {
        _CODIGO$copiar(fuentes, _temporal);
        fs.writeFileSync(path.join(_temporal, 'package.json'), '{"type": "module"}');
        _Orquestador = await _CODIGO$importar('orquestador.js');
        _Escena      = await _CODIGO$importar('escena.js');
        _S           = await _CODIGO$importar('sos.js');
        _CONFIG      = await _CODIGO$importar('config.js');
    }
    finally {
        fs.rmSync(_temporal, {recursive: true, force: true});
    }
    
    /**
     * representar
     * Ejecuta todos los cuadros de una escena de la lista 
     * y retorna el texto que describe el resultado.
     */
    async function representar(prueba) {
        const _azar = Math.random;
        Math.random = _AZAR$crear();
        try {
            return await _ESCENA$ejecutar(prueba);
        }
        finally {
            Math.random = _azar;
        }
    }
    
    
// --------------------------------------------------------------------------------------------------
//   FUNCIONES PRIVADAS
// vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
    
    function _CODIGO$copiar(origen, destino) {
        const _utileria = pathToFileURL(path.join(CARPETA, 'utileria.js')).href;
        fs.mkdirSync(destino, {recursive: true});
        for (const _archivo of fs.readdirSync(origen, {withFileTypes: true})) {
            const _origen  = path.join(origen, _archivo.name);
            const _destino = path.join(destino, _archivo.name);
            if (_archivo.isDirectory()) {
                _CODIGO$copiar(_origen, _destino);
            }
            else if (_archivo.name.endsWith('.js')) {
                const _codigo = fs.readFileSync(_origen, 'utf8').replace(
                    /^(\s*(?:import|export)\b[^'"\n]*?\bfrom\s*)(['"])([^'"]+)\2/gm,
                    (linea, inicio, comilla, modulo) => {
                        if (modulo == 'p5' || modulo == 'three')
                            return `${inicio}'${_utileria}'`;
                        return `${inicio}'${modulo.endsWith('.js') ? modulo : modulo + '.js'}'`;
                    });
                fs.writeFileSync(_destino, _codigo);
            }
        }
    }
    
    async function _CODIGO$importar(archivo) {
        return (await import(pathToFileURL(path.join(_temporal, archivo)).href)).default;
    }
    
    /**
     * _AZAR$crear
     * Reemplazo de "Math.random" que repite siempre la misma serie de números.
     */
    function _AZAR$crear() {
        let _numero = SEMILLA;
        return () => {
            _numero = (_numero * 16807) % 2147483647;
            return _numero / 2147483647;
        };
    }
    
    async function _ESCENA$ejecutar(prueba) {
        const _reloj = {ahora: 1000};
        const _utileria = UtileriaP5(_reloj);
        const _contenedor = {
            geometria : {ancho: prueba.ancho, alto: prueba.alto, factorEscala: 1, referencia: prueba.ancho},
            actualizar : () => false, 
            lienzo : () => {}, 
            seguimientoMouse : () => {}
        };
        
        // Los mismos pasos que realiza "sos.js" al crear una escena
        const _orquestador = _Orquestador(_S.O.S, _contenedor);
        _orquestador.asociar('THREE', {Clock: function() { return {getElapsedTime: () => 0}; }});
        _orquestador.asociar('P5', _utileria.P5);
        const _socorrista = _orquestador.socorrista();
        const _escena = _Escena(_socorrista);
        _orquestador.vincular(_escena);
        
        const _archivo = path.join(CARPETA, 'escenas', prueba.archivo);
        let _acciones = {};
        if (prueba.archivo.endsWith('.json')) {
            _socorrista.O.S.def(JSON.parse(fs.readFileSync(_archivo, 'utf8')));
            _escena.emplazar(_contenedor);
        }
        else {
            const _definir = (await import(pathToFileURL(_archivo).href)).default;
            _escena.emplazar(_contenedor);
            _acciones = _definir(_socorrista) ?? {};
        }
        
        // Ejecución, cuadro a cuadro
        const _resumen = [];
        const _detalle = [];
        const _cadaDetalle = Math.floor(prueba.cuadros / MOMENTOS);
        let _suma = _RESUMEN$vacio();
        for (let i = 1; i <= prueba.cuadros; i++) {
            _acciones[i]?.();
            _reloj.ahora += LAPSO;
            _utileria.comenzarCuadro();
            _escena.actualizar();
            _escena[_CONFIG.ACTO_EJECUCION]();
            _RESUMEN$sumar(_suma, _escena, _utileria.trazo());
            if (i % RESUMEN == 0) {
                _resumen.push([i, ...Object.values(_suma).map(_NUMERO$aTexto)]);
                _suma = _RESUMEN$vacio();
            }
            if (i % _cadaDetalle == 0) {
                _detalle.push(..._DETALLE$describir(i, _escena));
            }
        }
        
        return [
            `ESCENA ${prueba.nombre}: ${prueba.cuadros} cuadros de ${LAPSO} ms, ${prueba.ancho} x ${prueba.alto}`,
            '',
            `RESUMEN (cada renglón suma ${RESUMEN} cuadros, hasta el indicado)`,
            ..._TABLA$alinear([['cuadro', ...Object.keys(_suma)], ..._resumen]),
            '',
            `DETALLE (los primeros ${DETALLADOS} actores, en ${MOMENTOS} momentos)`,
            ..._TABLA$alinear([['cuadro', 'x', 'y', 'vel x', 'vel y', 'grandor', 'actor'], ..._detalle]),
            '',
            'EXPORTACIÓN',
            ..._escena.exportar().split(/\r?\n/),
            ''
        ].join('\n');
    }
    
    function _RESUMEN$vacio() {
        return {actores: 0, repartos: 0, x: 0, y: 0, velocidad: 0, grandor: 0, color: 0, trazo: 0};
    }
    
    function _RESUMEN$sumar(suma, escena, trazo) {
        for (const _actor of Object.values(escena.actores()).flat()) {
            suma.actores++;
            suma.x += _actor.posicion?.x ?? 0;
            suma.y += _actor.posicion?.y ?? 0;
            suma.velocidad += _actor.velocidad?.mag() ?? 0;
            suma.grandor += sumar(_actor.estilo?.grandor);
            suma.color += sumar(_actor.estilo?.color);
        }
        suma.repartos += Object.values(escena.repartos()).flat().length;
        suma.trazo += trazo;
    }
    
    /**
     * _DETALLE$describir
     * Recorre la escena en el orden en que se representa: primero los actores y luego
     * los repartos, con sus propios actores. A cada actor se lo nombra por su recorrido.
     */
    function _DETALLE$describir(cuadro, escena) {
        const _renglones = [];
        const _recorrer = (identificador, recorrido) => {
            (escena.actores(identificador) ?? []).forEach((actor, i) => {
                const _nombre = `${recorrido}${i + 1}`;
                _renglones.push([cuadro, ...[actor.posicion?.x, actor.posicion?.y, actor.velocidad?.x, actor.velocidad?.y,
                                             actor.estilo?.grandor].map(_NUMERO$aTexto), _nombre]);
                _recorrer(actor.identificador, _nombre + ' > ');
            });
            (escena.repartos(identificador) ?? []).forEach((reparto, i) => {
                _recorrer(reparto.identificador, `${recorrido}reparto ${i + 1} > `);
            });
        };
        _recorrer(escena.identificador, '');
        return _renglones.slice(0, DETALLADOS);
    }
    
    function _NUMERO$aTexto(numero) {
        return numero === undefined || numero === null ? '-' : Number(numero).toFixed(3).replace(/\.?0+$/, '').replace(/^-0$/, '0');
    }
    
    function _TABLA$alinear(renglones) {
        const _anchos = renglones[0].map((_, i) => Math.max(...renglones.map((r) => String(r[i]).length)));
        const _conTexto = renglones[0].at(-1) == 'actor';   // La última columna va alineada a la izquierda
        return renglones.map((r) => r.map((valor, i) => _conTexto && i == r.length - 1 ? valor : String(valor).padStart(_anchos[i])).join('  '));
    }
    
    return {representar};
}
