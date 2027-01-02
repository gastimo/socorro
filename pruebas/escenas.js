/*
 * =============================================================================
 * 
 *                    L I S T A   D E   E S C E N A S
 * 
 * =============================================================================
 * Escenas del set de pruebas. Son definiciones fijas: no se modifican, porque
 * cada una tiene su referencia en la carpeta "referencias". Para probar algo
 * nuevo se añade una escena a esta lista.
 * 
 *  - nombre      : nombre de la escena y de su archivo de referencia.
 *  - archivo     : definición, en la carpeta "escenas". Puede ser un JSON (como los
 *                  que lee "importarEscena") o un módulo que exporta una función
 *                  como la que recibe "alComenzar".
 *  - ancho, alto : medidas de referencia de la escena, en píxeles.
 *  - cuadros     : cantidad de cuadros que se ejecutan en la prueba.
 *  - shader      : la escena es un shader. Sólo se ve en el navegador, porque no
 *                  tiene "Actores" para comparar.
 */
export default [
    {nombre: 'circularia',     archivo: 'circularia.json',     ancho: 800,  alto: 600, cuadros: 1000},
    {nombre: 'dos-corifeos',   archivo: 'dos-corifeos.json',   ancho: 800,  alto: 600, cuadros: 1000},
    {nombre: 'tres-niveles',   archivo: 'tres-niveles.json',   ancho: 800,  alto: 600, cuadros: 700},
    {nombre: 'irradiacion',    archivo: 'irradiacion.js',      ancho: 1600, alto: 900, cuadros: 600},
    {nombre: 'influjo',        archivo: 'influjo.js',          ancho: 1000, alto: 750, cuadros: 600},
    {nombre: 'metaactores',    archivo: 'metaactores.js',      ancho: 800,  alto: 600, cuadros: 400},
    {nombre: 'reparto-en-vivo',       archivo: 'reparto-en-vivo.js',       ancho: 800, alto: 600, cuadros: 300},
    {nombre: 'velocidad-compartida',  archivo: 'velocidad-compartida.js',  ancho: 800, alto: 600, cuadros: 200},
    {nombre: 'ruido',          archivo: 'ruido.js',            ancho: 800,  alto: 600, cuadros: 400},
    {nombre: 'marea',          archivo: 'marea',               ancho: 800,  alto: 600, shader: true}
];
