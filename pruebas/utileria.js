/*
 * =============================================================================
 * 
 *                            U T I L E R Í A
 * 
 * =============================================================================
 * Reemplazos de "p5js" y de Three.js para ejecutar las escenas sin navegador. No
 * dibujan nada: anotan cada llamada, con sus argumentos y en el orden en que fue
 * hecha. Tienen sólo lo que "socorro" necesita para mover y representar "Actores".
 */
const FUNCIONES = ['push', 'pop', 'translate', 'rotate', 'scale', 'fill', 'noFill', 'stroke', 'noStroke',
                   'strokeWeight', 'circle', 'ellipse', 'rect', 'line', 'plane', 'background', 'ortho',
                   'shader', 'texture', 'image', 'text', 'textFont', 'textSize', 'rectMode', 'resizeCanvas'];


/**
 * UtileriaP5
 * Devuelve un objeto con las funciones de "p5js". El reloj lo maneja la prueba.
 *  - trazo() : suma de los argumentos de todas las llamadas del cuadro, cada una 
 *              multiplicada por su posición. Si cambia algún argumento, el orden o
 *              la cantidad de llamadas, el resultado es otro.
 */
export function UtileriaP5(reloj) {
    const _P5 = {};
    let _llamadas = 0;
    let _trazo = 0;
    
    _P5.PI = Math.PI;
    _P5.WEBGL = 'webgl';
    _P5.frameCount = 1;
    _P5.millis = () => reloj.ahora;
    _P5.noise = (x) => 0.5 + 0.5 * Math.sin(x) * Math.cos(x * 0.3);
    _P5.createCanvas = () => ({canvas: {}});
    _P5.color = (...argumentos) => _COLOR$crear(argumentos);
    _P5.red   = (color) => _COLOR$crear([color]).componentes[0];
    _P5.green = (color) => _COLOR$crear([color]).componentes[1];
    _P5.blue  = (color) => _COLOR$crear([color]).componentes[2];
    
    for (let i = 0; i < FUNCIONES.length; i++) {
        _P5[FUNCIONES[i]] = (...argumentos) => {
            _llamadas++;
            _trazo += _llamadas * (i + 1);
            for (const _argumento of argumentos) {
                _trazo += _llamadas * sumar(_argumento);
            }
        };
    }
    
    function comenzarCuadro() {
        _llamadas = 0;
        _trazo = 0;
        _P5.frameCount++;
    }
    
    return {P5: _P5, comenzarCuadro, trazo: () => _trazo};
}


/**
 * sumar
 * Convierte en un número el argumento de una llamada o el valor de un estilo:
 * de los colores, sean objetos o texto, suma sus componentes.
 */
export function sumar(valor) {
    if (valor === undefined || valor === null)
        return 0;
    if (typeof valor == 'number')
        return valor;
    if (typeof valor == 'string' || valor.mode !== undefined)
        return _COLOR$crear([valor]).componentes.reduce((suma, c) => suma + c, 0);
    return 0;
}


/**
 * _COLOR$crear
 * Equivale a la función "color" de p5js. Admite otro color, de uno a cuatro
 * números y los textos "#rgb", "#rrggbb", "rgb(...)" y "rgba(...)".
 */
function _COLOR$crear(argumentos) {
    const _valor = argumentos[0];
    if (_valor?.mode !== undefined)
        return _valor;
    
    let _componentes = argumentos;
    if (typeof _valor == 'string') {
        if (/^#[0-9a-f]{3}$/i.test(_valor))
            _componentes = [..._valor.slice(1)].map((c) => parseInt(c + c, 16));
        else if (/^#[0-9a-f]{6}$/i.test(_valor))
            _componentes = _valor.slice(1).match(/../g).map((c) => parseInt(c, 16));
        else if (/^rgba?\(/i.test(_valor))
            _componentes = _valor.match(/[\d.]+/g).map(Number);
        else
            throw new Error(`La utilería no conoce el color "${_valor}"`);
    }
    if (_componentes.length < 3)
        _componentes = [_componentes[0], _componentes[0], _componentes[0], _componentes[1] ?? 255];
    
    const _color = {mode: 'rgb', componentes: [..._componentes.slice(0, 3), _componentes[3] ?? 255]};
    _color.setAlpha = (alfa) => {
        _color.componentes[3] = alfa;
    };
    return _color;
}


// -----------------------------------------------------------------
//  Lo que importa "sos.js" al cargarse. Las pruebas no crean la escena
//  por esa vía, de modo que alcanza con que existan.
// -----------------------------------------------------------------
export function Clock() {
    return {getElapsedTime: () => 0};
}
export function Vector2(x = 0, y = 0) {
    return {x, y};
}
export default function p5() {
}
